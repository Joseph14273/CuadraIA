import { z } from "zod";

export const unidadSchema = z.enum(["unidad", "kg", "litro", "paquete"]);

/** Campos editables de un producto (sin valores por defecto). */
const productoBaseSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  precio: z.number().nonnegative("El precio no puede ser negativo"),
  stock: z.number().int("El stock debe ser un número entero").nonnegative(),
  stock_minimo: z.number().int().nonnegative(),
  unidad: unidadSchema,
});

/** Fila de la tabla `productos` tal como la devuelve Supabase. */
export const productoSchema = productoBaseSchema.extend({
  id: z.uuid(),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos para crear un producto. */
export const nuevoProductoSchema = productoBaseSchema.extend({
  stock: z.number().int("El stock debe ser un número entero").nonnegative().default(0),
  stock_minimo: z.number().int().nonnegative().default(0),
  unidad: unidadSchema.default("unidad"),
});

/** Datos para editar un producto: solo se envían los campos que cambian. */
export const actualizarProductoSchema = productoBaseSchema.partial();

export type Unidad = z.infer<typeof unidadSchema>;
export type Producto = z.infer<typeof productoSchema>;
export type NuevoProducto = z.input<typeof nuevoProductoSchema>;
export type ActualizarProducto = z.input<typeof actualizarProductoSchema>;
