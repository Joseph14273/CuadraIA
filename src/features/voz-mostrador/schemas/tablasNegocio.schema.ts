import { z } from "zod";

/**
 * Schemas de las tablas `productos` y `fiados` TAL COMO ESTÁN EN SUPABASE.
 *
 * Son un adaptador temporal: los schemas de features/inventario y features/fiados
 * (Integrante 2) todavía no coinciden con la base. Cuando se alineen, borra este
 * archivo y los adaptadores de services/ e importa los de esos features.
 */

/** Fila de `productos`. */
export const productoInventarioSchema = z.object({
  id: z.uuid(),
  nombre: z.string(),
  precio_venta: z.coerce.number(),
  costo: z.coerce.number(),
  stock: z.coerce.number().int(),
  stock_minimo: z.coerce.number().int(),
  actualizado_en: z.iso.datetime({ offset: true }),
});

export const estadoFiadoLibretaSchema = z.enum(["pendiente", "pagado"]);

/** Fila de `fiados`. */
export const fiadoLibretaSchema = z.object({
  id: z.uuid(),
  cliente: z.string(),
  concepto: z.string(),
  monto_pendiente: z.coerce.number(),
  estado: estadoFiadoLibretaSchema,
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos para anotar un fiado nuevo en la libreta. */
export const nuevoFiadoLibretaSchema = z.object({
  cliente: z.string().trim().min(1, "El fiado necesita cliente").max(100),
  concepto: z.string().trim().min(1).max(200),
  monto_pendiente: z.number().positive("El monto del fiado debe ser mayor a 0"),
});

export type ProductoInventario = z.infer<typeof productoInventarioSchema>;
export type EstadoFiadoLibreta = z.infer<typeof estadoFiadoLibretaSchema>;
export type FiadoLibreta = z.infer<typeof fiadoLibretaSchema>;
export type NuevoFiadoLibreta = z.input<typeof nuevoFiadoLibretaSchema>;
