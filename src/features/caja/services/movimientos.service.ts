import { supabase } from "@/shared/lib/supabase";

import {
  movimientoSchema,
  nuevoMovimientoSchema,
  type Movimiento,
  type NuevoMovimiento,
} from "../schemas/movimiento.schema";

const TABLA = "movimientos";

export async function listarMovimientos(): Promise<Movimiento[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("creado_en", { ascending: false });
  if (error) throw error;
  return movimientoSchema.array().parse(data);
}

export async function crearMovimiento(input: NuevoMovimiento): Promise<Movimiento> {
  const payload = nuevoMovimientoSchema.parse(input);
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return movimientoSchema.parse(data);
}

export async function eliminarMovimiento(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
