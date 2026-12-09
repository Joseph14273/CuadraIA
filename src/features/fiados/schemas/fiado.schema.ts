import { z } from "zod";

export const estadoFiadoSchema = z.enum(["pendiente", "abonado", "pagado"]);

/** Fila de la tabla `fiados` en Supabase. */
export const fiadoSchema = z.object({
  id: z.uuid(),
  cliente_nombre: z.string().trim().min(1, "El nombre del cliente es obligatorio").max(100),
  monto: z.number().positive("El monto debe ser mayor a 0"),
  saldo_pendiente: z.number().nonnegative(),
  estado: estadoFiadoSchema.default("pendiente"),
  nota: z.string().trim().max(200).optional(),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos que llegan del formulario para registrar un fiado. */
export const nuevoFiadoSchema = fiadoSchema.omit({
  id: true,
  creado_en: true,
  saldo_pendiente: true,
  estado: true,
});

export type EstadoFiado = z.infer<typeof estadoFiadoSchema>;
export type Fiado = z.infer<typeof fiadoSchema>;
export type NuevoFiado = z.input<typeof nuevoFiadoSchema>;
