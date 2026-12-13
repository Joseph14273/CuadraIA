import { z } from "zod";

/** Debe coincidir con el CHECK de la columna `movimientos.tipo` en Supabase. */
export const tipoMovimientoSchema = z.enum(["venta", "gasto", "fiado"]);
export const origenMovimientoSchema = z.enum(["voz", "manual"]);

/**
 * Prefijo con el que se guardan los abonos de clientes.
 * La tabla no tiene tipo 'abono': un abono es una `venta` (dinero que entra)
 * con concepto "Abono de <cliente>".
 */
export const PREFIJO_ABONO = "Abono de ";

/** Campos editables de un movimiento (sin valores por defecto). */
const movimientoBaseSchema = z.object({
  tipo: tipoMovimientoSchema,
  concepto: z.string().trim().min(1, "Escribe qué se vendió o pagó").max(200),
  cantidad: z.number().positive("La cantidad debe ser mayor a 0"),
  precio_unitario: z.number().nonnegative("El precio no puede ser negativo"),
  total: z.number().nonnegative("El total no puede ser negativo"),
  cliente: z.string().trim().min(1).max(100).nullish(),
  pagado: z.boolean(),
  origen: origenMovimientoSchema,
});

/** Fila de la tabla `movimientos` tal como la devuelve Supabase. */
export const movimientoSchema = movimientoBaseSchema.extend({
  id: z.uuid(),
  // numeric de Postgres puede llegar como texto según la configuración: se convierte a número.
  cantidad: z.coerce.number(),
  precio_unitario: z.coerce.number(),
  total: z.coerce.number(),
  creado_en: z.iso.datetime({ offset: true }),
});

/**
 * Datos para crear un movimiento (formulario manual o voz).
 * - `cantidad` por defecto 1 y `origen` por defecto 'manual'.
 * - `pagado` por defecto: true para venta/gasto, false para fiado.
 * - Un fiado siempre necesita cliente.
 * Listo para usar con `zodResolver(nuevoMovimientoSchema)` en React Hook Form.
 */
export const nuevoMovimientoSchema = movimientoBaseSchema
  .extend({
    cantidad: z.number().positive("La cantidad debe ser mayor a 0").default(1),
    pagado: z.boolean().optional(),
    origen: origenMovimientoSchema.default("manual"),
  })
  .superRefine((m, ctx) => {
    if (m.tipo === "fiado" && !m.cliente) {
      ctx.addIssue({ code: "custom", path: ["cliente"], message: "Un fiado necesita el nombre del cliente" });
    }
  })
  .transform((m) => ({ ...m, pagado: m.pagado ?? m.tipo !== "fiado" }));

/** Datos para editar un movimiento: solo se envían los campos que cambian. */
export const actualizarMovimientoSchema = movimientoBaseSchema.partial();

export type TipoMovimiento = z.infer<typeof tipoMovimientoSchema>;
export type OrigenMovimiento = z.infer<typeof origenMovimientoSchema>;
export type Movimiento = z.infer<typeof movimientoSchema>;
export type NuevoMovimiento = z.input<typeof nuevoMovimientoSchema>;
export type ActualizarMovimiento = z.input<typeof actualizarMovimientoSchema>;

/** Un abono es una venta cuyo concepto empieza con "Abono de ". */
export function esAbono(m: Pick<Movimiento, "tipo" | "concepto">): boolean {
  return m.tipo === "venta" && m.concepto.startsWith(PREFIJO_ABONO);
}
