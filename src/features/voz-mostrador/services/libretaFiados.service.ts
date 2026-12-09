/**
 * Adaptador temporal de la tabla `fiados` (libreta de cuentas por cobrar).
 * Ver nota en ../schemas/tablasNegocio.schema.ts.
 */
import { supabase } from "@/shared/lib/supabase";
import { normalizarTexto, redondearDinero } from "@/shared/lib/texto";

import {
  fiadoLibretaSchema,
  nuevoFiadoLibretaSchema,
  type EstadoFiadoLibreta,
  type FiadoLibreta,
  type NuevoFiadoLibreta,
} from "../schemas/tablasNegocio.schema";

const TABLA = "fiados";

export async function listarFiadosPendientes(): Promise<FiadoLibreta[]> {
  const { data, error } = await supabase
    .from(TABLA)
    .select("*")
    .eq("estado", "pendiente")
    .order("creado_en", { ascending: true });
  if (error) throw error;
  return fiadoLibretaSchema.array().parse(data);
}

/** Suma de todo lo que los clientes deben ahora mismo. */
export async function totalPorCobrar(): Promise<number> {
  const pendientes = await listarFiadosPendientes();
  return redondearDinero(pendientes.reduce((total, f) => total + f.monto_pendiente, 0));
}

export async function crearFiadoLibreta(input: NuevoFiadoLibreta): Promise<FiadoLibreta> {
  const payload = nuevoFiadoLibretaSchema.parse(input);
  const { data, error } = await supabase
    .from(TABLA)
    .insert({ ...payload, estado: "pendiente" })
    .select()
    .single();
  if (error) throw error;
  return fiadoLibretaSchema.parse(data);
}

export async function eliminarFiadoLibreta(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}

/** Estado previo de un fiado tocado por un abono, para poder deshacerlo. */
export type CambioFiado = {
  fiadoId: string;
  montoAnterior: number;
  estadoAnterior: EstadoFiadoLibreta;
};

export type ResultadoAbono = {
  aplicado: number;
  sobrante: number;
  deudaRestante: number;
  cambios: CambioFiado[];
};

/**
 * Descuenta un abono de las deudas pendientes del cliente, empezando por la más antigua.
 * Lanza un error si el cliente no tiene deudas pendientes.
 */
export async function aplicarAbono(cliente: string, monto: number): Promise<ResultadoAbono> {
  const nombre = normalizarTexto(cliente);
  const deudas = (await listarFiadosPendientes()).filter((f) => normalizarTexto(f.cliente) === nombre);
  if (deudas.length === 0) {
    throw new Error(`${cliente} no tiene fiados pendientes`);
  }

  let restante = redondearDinero(monto);
  const cambios: CambioFiado[] = [];

  for (const deuda of deudas) {
    if (restante <= 0) break;
    const descuento = Math.min(restante, deuda.monto_pendiente);
    const nuevoMonto = redondearDinero(deuda.monto_pendiente - descuento);
    const nuevoEstado: EstadoFiadoLibreta = nuevoMonto === 0 ? "pagado" : "pendiente";

    const { error } = await supabase
      .from(TABLA)
      .update({ monto_pendiente: nuevoMonto, estado: nuevoEstado })
      .eq("id", deuda.id);
    if (error) {
      await revertirAbono(cambios); // deja la libreta como estaba
      throw error;
    }

    cambios.push({ fiadoId: deuda.id, montoAnterior: deuda.monto_pendiente, estadoAnterior: deuda.estado });
    restante = redondearDinero(restante - descuento);
  }

  const deudaTotal = deudas.reduce((t, d) => t + d.monto_pendiente, 0);
  const aplicado = redondearDinero(monto - restante);
  return {
    aplicado,
    sobrante: restante,
    deudaRestante: redondearDinero(deudaTotal - aplicado),
    cambios,
  };
}

/** Devuelve los fiados a como estaban antes del abono. */
export async function revertirAbono(cambios: CambioFiado[]): Promise<void> {
  for (const cambio of cambios) {
    const { error } = await supabase
      .from(TABLA)
      .update({ monto_pendiente: cambio.montoAnterior, estado: cambio.estadoAnterior })
      .eq("id", cambio.fiadoId);
    if (error) throw error;
  }
}
