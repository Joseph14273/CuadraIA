import { z } from "zod";

/** Qué quiso hacer el usuario al hablarle a "Cuadra". */
export const intencionVozSchema = z.enum(["venta", "gasto", "fiado", "consulta", "desconocida"]);

export const itemVozSchema = z.object({
  producto: z.string().trim().min(1),
  cantidad: z.number().positive().default(1),
  precio_unitario: z.number().nonnegative().optional(),
});

/** Resultado de interpretar una orden de voz en el modo mostrador. */
export const vozOrdenSchema = z.object({
  transcripcion: z.string().trim().min(1),
  intencion: intencionVozSchema,
  items: z.array(itemVozSchema).default([]),
  monto_total: z.number().nonnegative().optional(),
  cliente_nombre: z.string().trim().optional(),
  confianza: z.number().min(0).max(1),
});

export type IntencionVoz = z.infer<typeof intencionVozSchema>;
export type ItemVoz = z.infer<typeof itemVozSchema>;
export type VozOrden = z.infer<typeof vozOrdenSchema>;
