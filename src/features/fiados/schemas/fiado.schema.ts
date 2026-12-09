import { z } from "zod";

export const estadoFiadoSchema = z.enum(["pendiente", "abonado", "pagado"]);

/** Campos editables de un fiado (sin valores por defecto). */
const fiadoBaseSchema = z.object({
  cliente_nombre: z.string().trim().min(1, "El nombre del cliente es obligatorio").max(100),
  monto: z.number().positive("El monto debe ser mayor a 0"),
  saldo_pendiente: z.number().nonnegative(),
  estado: estadoFiadoSchema,
  nota: z.string().trim().max(200).nullish(),
});

/** Fila de la tabla `fiados` tal como la devuelve Supabase. */
export const fiadoSchema = fiadoBaseSchema.extend({
  id: z.uuid(),
  creado_en: z.iso.datetime({ offset: true }),
});

/**
 * Datos para registrar un fiado nuevo.
 * El saldo y el estado los calcula el service (saldo = monto, estado = pendiente).
 */
export const nuevoFiadoSchema = fiadoBaseSchema.pick({
  cliente_nombre: true,
  monto: true,
  nota: true,
});

/** Datos para editar un fiado: solo se envían los campos que cambian. */
export const actualizarFiadoSchema = fiadoBaseSchema.partial();

/** Abono de un cliente a su deuda. */
export const abonoSchema = z.number().positive("El abono debe ser mayor a 0");

export type EstadoFiado = z.infer<typeof estadoFiadoSchema>;
export type Fiado = z.infer<typeof fiadoSchema>;
export type NuevoFiado = z.input<typeof nuevoFiadoSchema>;
export type ActualizarFiado = z.input<typeof actualizarFiadoSchema>;
