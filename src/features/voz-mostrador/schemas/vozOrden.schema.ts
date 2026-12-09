import { z } from "zod";

/** Qué quiso hacer el usuario al hablarle a "Cuadra". */
export const intencionVozSchema = z.enum(["venta", "gasto", "fiado", "consulta", "desconocida"]);

/** Un producto mencionado en la orden: "dos colas y un pan". */
export const itemVozSchema = z.object({
  producto: z.string().trim().min(1),
  cantidad: z.number().positive().default(1),
  precio_unitario: z.number().nonnegative().optional(),
});

/**
 * Resultado de interpretar una orden de voz en el modo mostrador.
 * Es la forma que debe devolver la IA (Gemini/OpenRouter); se valida
 * con este schema antes de convertirla en movimiento o fiado.
 */
export const vozOrdenSchema = z.object({
  transcripcion: z.string().trim().min(1),
  intencion: intencionVozSchema,
  items: z.array(itemVozSchema).default([]),
  monto_total: z.number().nonnegative().optional(),
  cliente_nombre: z.string().trim().min(1).optional(),
  confianza: z.number().min(0).max(1),
});

export type IntencionVoz = z.infer<typeof intencionVozSchema>;
export type ItemVoz = z.infer<typeof itemVozSchema>;
export type VozOrden = z.infer<typeof vozOrdenSchema>;
