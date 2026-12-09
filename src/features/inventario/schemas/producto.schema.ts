import { z } from "zod";

export const unidadSchema = z.enum(["unidad", "kg", "litro", "paquete"]);

/** Fila de la tabla `productos` en Supabase. */
export const productoSchema = z.object({
  id: z.uuid(),
  nombre: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  precio: z.number().nonnegative("El precio no puede ser negativo"),
  stock: z.number().int().nonnegative(),
  stock_minimo: z.number().int().nonnegative().default(0),
  unidad: unidadSchema.default("unidad"),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos que llegan del formulario para crear un producto. */
export const nuevoProductoSchema = productoSchema.omit({ id: true, creado_en: true });

export type Unidad = z.infer<typeof unidadSchema>;
export type Producto = z.infer<typeof productoSchema>;
export type NuevoProducto = z.input<typeof nuevoProductoSchema>;
