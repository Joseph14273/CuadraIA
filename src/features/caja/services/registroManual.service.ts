import { crearFiadoLibreta } from "@/features/voz-mostrador/services/libretaFiados.service";
import { redondearDinero } from "@/shared/lib/texto";

import type { MovimientoParsedResult } from "../components/MovimientoModal";
import type { Movimiento } from "../schemas/movimiento.schema";
import { crearMovimiento, eliminarMovimiento } from "./movimientos.service";

/**
 * Guarda en Supabase lo anotado a mano con el MovimientoModal ("+ Anotar").
 * Si es un fiado, también lo anota en la libreta de fiados, igual que el modo voz.
 */
export async function registrarMovimientoManual(datos: MovimientoParsedResult): Promise<Movimiento> {
  const total = redondearDinero(datos.total);
  const movimiento = await crearMovimiento({
    tipo: datos.tipo,
    concepto: datos.concepto,
    cantidad: datos.cantidad,
    precio_unitario: redondearDinero(datos.precioUnitario),
    total,
    cliente: datos.cliente ?? null,
    origen: "manual",
  });

  if (datos.tipo === "fiado") {
    try {
      await crearFiadoLibreta({
        cliente: datos.cliente ?? "",
        concepto: `${datos.cantidad} × ${datos.concepto}`,
        monto_pendiente: total,
      });
    } catch (error) {
      await eliminarMovimiento(movimiento.id).catch(() => undefined); // no dejar el fiado a medias
      throw error;
    }
  }
  return movimiento;
}
