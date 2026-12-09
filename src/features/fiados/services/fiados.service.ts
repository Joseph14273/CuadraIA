import { supabase } from "@/shared/lib/supabase";

import {
  abonoSchema,
  actualizarFiadoSchema,
  fiadoSchema,
  nuevoFiadoSchema,
  type ActualizarFiado,
  type Fiado,
  type NuevoFiado,
} from "../schemas/fiado.schema";

const TABLA = "fiados";

export async function listarFiados(): Promise<Fiado[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("creado_en", { ascending: false });
  if (error) throw error;
  return fiadoSchema.array().parse(data);
}

export async function listarFiadosPendientes(): Promise<Fiado[]> {
  const { data, error } = await supabase
    .from(TABLA)
    .select("*")
    .neq("estado", "pagado")
    .order("creado_en", { ascending: true });
  if (error) throw error;
  return fiadoSchema.array().parse(data);
}

export async function obtenerFiado(id: string): Promise<Fiado | null> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? fiadoSchema.parse(data) : null;
}

export async function crearFiado(input: NuevoFiado): Promise<Fiado> {
  const nuevo = nuevoFiadoSchema.parse(input);
  const payload = { ...nuevo, saldo_pendiente: nuevo.monto, estado: "pendiente" as const };
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return fiadoSchema.parse(data);
}

export async function actualizarFiado(id: string, cambios: ActualizarFiado): Promise<Fiado> {
  const payload = actualizarFiadoSchema.parse(cambios);
  const { data, error } = await supabase.from(TABLA).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return fiadoSchema.parse(data);
}

/** Resta el abono del saldo y actualiza el estado (abonado o pagado). */
export async function registrarAbono(fiado: Fiado, abono: number): Promise<Fiado> {
  const monto = abonoSchema.parse(abono);
  const saldo = Math.max(0, fiado.saldo_pendiente - monto);
  return actualizarFiado(fiado.id, {
    saldo_pendiente: saldo,
    estado: saldo === 0 ? "pagado" : "abonado",
  });
}

export async function eliminarFiado(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
