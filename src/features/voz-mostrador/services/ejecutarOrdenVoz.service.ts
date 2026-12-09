import { crearMovimiento, eliminarMovimiento } from "@/features/caja/services/movimientos.service";
import { PREFIJO_ABONO, type Movimiento } from "@/features/caja/schemas/movimiento.schema";
import { formatearDinero } from "@/shared/lib/texto";

import type { ProductoInventario } from "../schemas/tablasNegocio.schema";
import type { OperacionInterpretada } from "./iaParser.service";
import { ajustarStock, buscarProducto, type CambioStock } from "./inventarioNegocio.service";
import {
  aplicarAbono,
  crearFiadoLibreta,
  eliminarFiadoLibreta,
  revertirAbono,
  type CambioFiado,
} from "./libretaFiados.service";

export type EstadoOperacion = "registrada" | "fallida" | "deshecha";

/** Resultado de una operación, con todo lo necesario para mostrarla y deshacerla. */
export type OperacionEjecutada = {
  clave: string;
  operacion: OperacionInterpretada;
  estado: EstadoOperacion;
  /** Motivo si falló. */
  error?: string;
  /** Algo que se registró pero con un detalle a revisar (p. ej. no se encontró el producto). */
  avisos: string[];
  movimiento?: Movimiento;
  stock?: CambioStock;
  fiadoCreadoId?: string;
  abonos?: CambioFiado[];
};

/**
 * Registra en Supabase cada operación interpretada:
 * 1. Guarda el movimiento con origen 'voz'.
 * 2. Venta o fiado de un producto del inventario → descuenta stock (sin bajar de 0).
 * 3. Fiado → crea la deuda en la libreta `fiados`.
 * 4. Abono → descuenta la deuda del cliente y guarda el ingreso como venta "Abono de …".
 * Cada operación se procesa por separado: si una falla, las demás siguen.
 */
export async function ejecutarOrdenVoz(
  operaciones: OperacionInterpretada[],
  inventario: ProductoInventario[],
): Promise<OperacionEjecutada[]> {
  const resultados: OperacionEjecutada[] = [];
  for (const [indice, operacion] of operaciones.entries()) {
    const base: OperacionEjecutada = {
      clave: `${Date.now()}-${indice}`,
      operacion,
      estado: "registrada",
      avisos: [],
    };
    try {
      resultados.push(
        operacion.tipo === "abono"
          ? await ejecutarAbono(base)
          : await ejecutarVentaGastoFiado(base, inventario),
      );
    } catch (error) {
      resultados.push({ ...base, estado: "fallida", error: mensajeAmigable(error) });
    }
  }
  return resultados;
}

async function ejecutarVentaGastoFiado(
  resultado: OperacionEjecutada,
  inventario: ProductoInventario[],
): Promise<OperacionEjecutada> {
  const op = resultado.operacion;
  if (op.tipo === "abono") throw new Error("Operación inesperada");
  if (op.total <= 0) throw new Error(`Falta el precio de ${op.concepto}`);

  const producto = op.tipo === "gasto" ? undefined : buscarProducto(op.concepto, inventario, op.producto_id);

  // 1. Movimiento
  const movimiento = await crearMovimiento({
    tipo: op.tipo,
    concepto: producto?.nombre ?? op.concepto,
    cantidad: op.cantidad,
    precio_unitario: op.precio_unitario,
    total: op.total,
    cliente: op.cliente ?? null,
    origen: "voz",
  });
  resultado.movimiento = movimiento;

  // 2. Stock (venta o fiado de mercadería)
  if (op.tipo !== "gasto") {
    if (producto) {
      try {
        resultado.stock = await ajustarStock(producto.id, -op.cantidad);
        if (resultado.stock.nuevo === 0) resultado.avisos.push(`${producto.nombre} se quedó sin stock`);
      } catch {
        resultado.avisos.push(`No pude descontar el stock de ${producto.nombre}`);
      }
    } else {
      resultado.avisos.push(`"${op.concepto}" no está en el inventario: no se descontó stock`);
    }
  }

  // 3. Libreta de fiados
  if (op.tipo === "fiado") {
    try {
      const fiado = await crearFiadoLibreta({
        cliente: op.cliente ?? "",
        concepto: `${op.cantidad} × ${producto?.nombre ?? op.concepto}`,
        monto_pendiente: op.total,
      });
      resultado.fiadoCreadoId = fiado.id;
    } catch (error) {
      // Sin la deuda anotada el fiado queda incompleto: se deshace todo lo anterior.
      await deshacerEfectos(resultado).catch(() => undefined);
      throw error;
    }
  }

  return resultado;
}

async function ejecutarAbono(resultado: OperacionEjecutada): Promise<OperacionEjecutada> {
  const op = resultado.operacion;
  const cliente = op.cliente ?? "";
  if (op.total <= 0) throw new Error(`Falta el monto del abono de ${cliente}`);

  // 1. Primero la libreta: si el cliente no debe nada, no se registra dinero fantasma.
  const abono = await aplicarAbono(cliente, op.total);
  resultado.abonos = abono.cambios;

  // 2. Ingreso en caja por lo que realmente se aplicó a la deuda.
  try {
    resultado.movimiento = await crearMovimiento({
      tipo: "venta",
      concepto: `${PREFIJO_ABONO}${cliente}`,
      cantidad: 1,
      precio_unitario: abono.aplicado,
      total: abono.aplicado,
      cliente,
      origen: "voz",
    });
  } catch (error) {
    await revertirAbono(abono.cambios).catch(() => undefined);
    throw error;
  }

  if (abono.sobrante > 0) {
    resultado.avisos.push(`${cliente} solo debía ${formatearDinero(abono.aplicado)}; sobran ${formatearDinero(abono.sobrante)}`);
  }
  resultado.avisos.push(
    abono.deudaRestante > 0
      ? `A ${cliente} le quedan ${formatearDinero(abono.deudaRestante)} por pagar`
      : `${cliente} quedó al día`,
  );
  return resultado;
}

/** Revierte una operación registrada: movimiento, stock, fiado creado y abonos. */
export async function deshacerOperacion(resultado: OperacionEjecutada): Promise<OperacionEjecutada> {
  if (resultado.estado !== "registrada") return resultado;
  await deshacerEfectos(resultado);
  return { ...resultado, estado: "deshecha" };
}

async function deshacerEfectos(resultado: OperacionEjecutada): Promise<void> {
  if (resultado.fiadoCreadoId) await eliminarFiadoLibreta(resultado.fiadoCreadoId);
  if (resultado.abonos?.length) await revertirAbono(resultado.abonos);
  if (resultado.stock) {
    // Devuelve solo lo que se descontó, por si el stock cambió después.
    const descontado = resultado.stock.anterior - resultado.stock.nuevo;
    if (descontado > 0) await ajustarStock(resultado.stock.productoId, descontado);
  }
  if (resultado.movimiento) await eliminarMovimiento(resultado.movimiento.id);
}

/** Texto para leer en voz alta cuando alguna operación falló (la IA no sabe de esos errores). */
export function resumenHablado(resultados: OperacionEjecutada[], respuestaIA: string): string {
  const fallidas = resultados.filter((r) => r.estado === "fallida");
  if (fallidas.length === 0) return respuestaIA;

  const registradas = resultados.length - fallidas.length;
  const problemas = fallidas.map((r) => r.error).join(". ");
  return registradas > 0
    ? `Registré ${registradas} de ${resultados.length} operaciones. No pude con el resto: ${problemas}.`
    : `No pude registrar la orden: ${problemas}.`;
}

function mensajeAmigable(error: unknown): string {
  if (error instanceof Error && error.message) {
    if (/network|fetch|failed to fetch/i.test(error.message)) return "sin conexión con la base de datos";
    return error.message;
  }
  // Errores de Supabase (PostgrestError) son objetos con `message`.
  if (typeof error === "object" && error && "message" in error && typeof error.message === "string") {
    return error.message;
  }
  return "error desconocido";
}
