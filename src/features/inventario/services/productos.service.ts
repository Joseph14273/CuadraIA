import { supabase } from "@/shared/lib/supabase";

import {
  actualizarProductoSchema,
  nuevoProductoSchema,
  productoSchema,
  type ActualizarProducto,
  type NuevoProducto,
  type Producto,
} from "../schemas/producto.schema";

const TABLA = "productos";

export async function listarProductos(): Promise<Producto[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("nombre");
  if (error) throw error;
  return productoSchema.array().parse(data);
}

export async function obtenerProducto(id: string): Promise<Producto | null> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? productoSchema.parse(data) : null;
}

export async function crearProducto(input: NuevoProducto): Promise<Producto> {
  const payload = nuevoProductoSchema.parse(input);
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return productoSchema.parse(data);
}

export async function actualizarProducto(id: string, cambios: ActualizarProducto): Promise<Producto> {
  const payload = actualizarProductoSchema.parse(cambios);
  const { data, error } = await supabase.from(TABLA).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return productoSchema.parse(data);
}

export async function eliminarProducto(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
