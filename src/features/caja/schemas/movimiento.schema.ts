import { z } from "zod";

export const tipoMovimientoSchema = z.enum(["ingreso", "egreso"]);
export const metodoPagoSchema = z.enum(["efectivo", "transferencia", "tarjeta"]);

/** Campos editables de un movimiento (sin valores por defecto). */
const movimientoBaseSchema = z.object({
  tipo: tipoMovimientoSchema,
  monto: z.number().positive("El monto debe ser mayor a 0"),
  descripcion: z.string().trim().max(200).nullish(),
  metodo_pago: metodoPagoSchema,
});

/** Fila de la tabla `movimientos` tal como la devuelve Supabase. */
export const movimientoSchema = movimientoBaseSchema.extend({
  id: z.uuid(),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos para crear un movimiento (formulario o voz). */
export const nuevoMovimientoSchema = movimientoBaseSchema.extend({
  metodo_pago: metodoPagoSchema.default("efectivo"),
});

/** Datos para editar un movimiento: solo se envían los campos que cambian. */
export const actualizarMovimientoSchema = movimientoBaseSchema.partial();

export type TipoMovimiento = z.infer<typeof tipoMovimientoSchema>;
export type MetodoPago = z.infer<typeof metodoPagoSchema>;
export type Movimiento = z.infer<typeof movimientoSchema>;
export type NuevoMovimiento = z.input<typeof nuevoMovimientoSchema>;
export type ActualizarMovimiento = z.input<typeof actualizarMovimientoSchema>;
