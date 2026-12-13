import { z } from "zod";

/**
 * Operaciones que la IA puede extraer de una frase.
 * `abono` no existe como tipo en la tabla `movimientos`: se guarda como venta
 * "Abono de <cliente>" y además descuenta la deuda en `fiados`.
 */
export const tipoOperacionVozSchema = z.enum(["venta", "gasto", "fiado", "abono"]);

/**
 * La IA a veces devuelve números como texto ("1.25" o "1,25") o null.
 * null y "" se tratan como ausentes, para que apliquen los valores por defecto.
 */
function aNumero(valor: unknown): unknown {
  if (valor === null || valor === undefined || valor === "") return undefined;
  if (typeof valor === "string") return Number(valor.replace(",", "."));
  return valor;
}

/** Una operación extraída de la frase: "vendí 3 empanadas a 1.25". */
export const operacionVozSchema = z
  .object({
    tipo: tipoOperacionVozSchema,
    concepto: z.string().trim().min(1),
    producto_id: z.string().trim().min(1).nullish(),
    cantidad: z.preprocess(aNumero, z.number().positive().default(1)),
    precio_unitario: z.preprocess(aNumero, z.number().nonnegative()),
    total: z.preprocess(aNumero, z.number().nonnegative().optional()),
    cliente: z.string().trim().min(1).nullish(),
  })
  .superRefine((op, ctx) => {
    if ((op.tipo === "fiado" || op.tipo === "abono") && !op.cliente) {
      ctx.addIssue({ code: "custom", path: ["cliente"], message: `Un ${op.tipo} necesita el nombre del cliente` });
    }
  });

/** Respuesta completa de la IA para una orden de voz. Se valida antes de usarla. */
export const vozOrdenSchema = z.object({
  /** Lo que la IA escuchó, cuando la orden llega como audio. */
  transcripcion: z.string().trim().nullish(),
  operaciones: z.array(operacionVozSchema).default([]),
  respuesta_hablada: z.string().trim().min(1).max(400),
});

export type TipoOperacionVoz = z.infer<typeof tipoOperacionVozSchema>;
export type OperacionVoz = z.infer<typeof operacionVozSchema>;
export type VozOrden = z.infer<typeof vozOrdenSchema>;
