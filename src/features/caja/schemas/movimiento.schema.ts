import { z } from "zod";

export const tipoMovimientoSchema = z.enum(["ingreso", "egreso"]);
export const metodoPagoSchema = z.enum(["efectivo", "transferencia", "tarjeta"]);

/** Fila de la tabla `movimientos` en Supabase. */
export const movimientoSchema = z.object({
  id: z.uuid(),
  tipo: tipoMovimientoSchema,
  monto: z.number().positive("El monto debe ser mayor a 0"),
  descripcion: z.string().trim().max(200).optional(),
  metodo_pago: metodoPagoSchema.default("efectivo"),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos que llegan del formulario para crear un movimiento. */
export const nuevoMovimientoSchema = movimientoSchema.omit({ id: true, creado_en: true });

export type TipoMovimiento = z.infer<typeof tipoMovimientoSchema>;
export type MetodoPago = z.infer<typeof metodoPagoSchema>;
export type Movimiento = z.infer<typeof movimientoSchema>;
export type NuevoMovimiento = z.input<typeof nuevoMovimientoSchema>;
