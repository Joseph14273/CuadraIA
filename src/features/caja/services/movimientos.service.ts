import { supabase } from "@/shared/lib/supabase";

import {
  actualizarMovimientoSchema,
  movimientoSchema,
  nuevoMovimientoSchema,
  type ActualizarMovimiento,
  type Movimiento,
  type NuevoMovimiento,
} from "../schemas/movimiento.schema";

const TABLA = "movimientos";

/** Movimientos del más reciente al más antiguo; con `desde`, solo los posteriores a esa fecha. */
export async function listarMovimientos(opciones: { desde?: Date } = {}): Promise<Movimiento[]> {
  let consulta = supabase.from(TABLA).select("*");
  if (opciones.desde) consulta = consulta.gte("creado_en", opciones.desde.toISOString());
  const { data, error } = await consulta.order("creado_en", { ascending: false });
  if (error) throw error;
  return movimientoSchema.array().parse(data);
}

export async function obtenerMovimiento(id: string): Promise<Movimiento | null> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? movimientoSchema.parse(data) : null;
}

export async function crearMovimiento(input: NuevoMovimiento): Promise<Movimiento> {
  const payload = nuevoMovimientoSchema.parse(input);
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return movimientoSchema.parse(data);
}

export async function actualizarMovimiento(id: string, cambios: ActualizarMovimiento): Promise<Movimiento> {
  const payload = actualizarMovimientoSchema.parse(cambios);
  const { data, error } = await supabase.from(TABLA).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return movimientoSchema.parse(data);
}

export async function eliminarMovimiento(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
