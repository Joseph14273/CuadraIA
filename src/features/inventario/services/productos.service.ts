import { supabase } from "@/shared/lib/supabase";

import {
  nuevoProductoSchema,
  productoSchema,
  type NuevoProducto,
  type Producto,
} from "../schemas/producto.schema";

const TABLA = "productos";

export async function listarProductos(): Promise<Producto[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("nombre");
  if (error) throw error;
  return productoSchema.array().parse(data);
}

export async function crearProducto(input: NuevoProducto): Promise<Producto> {
  const payload = nuevoProductoSchema.parse(input);
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return productoSchema.parse(data);
}

export async function actualizarStock(id: string, stock: number): Promise<Producto> {
  const { data, error } = await supabase.from(TABLA).update({ stock }).eq("id", id).select().single();
  if (error) throw error;
  return productoSchema.parse(data);
}
