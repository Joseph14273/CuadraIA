import { supabase } from "@/shared/lib/supabase";

import { fiadoSchema, nuevoFiadoSchema, type Fiado, type NuevoFiado } from "../schemas/fiado.schema";

const TABLA = "fiados";

export async function listarFiadosPendientes(): Promise<Fiado[]> {
  const { data, error } = await supabase
    .from(TABLA)
    .select("*")
    .neq("estado", "pagado")
    .order("creado_en", { ascending: true });
  if (error) throw error;
  return fiadoSchema.array().parse(data);
}

export async function crearFiado(input: NuevoFiado): Promise<Fiado> {
  const payload = nuevoFiadoSchema.parse(input);
  const { data, error } = await supabase
    .from(TABLA)
    .insert({ ...payload, saldo_pendiente: payload.monto, estado: "pendiente" })
    .select()
    .single();
  if (error) throw error;
  return fiadoSchema.parse(data);
}

export async function registrarAbono(fiado: Fiado, abono: number): Promise<Fiado> {
  const saldo = Math.max(0, fiado.saldo_pendiente - abono);
  const { data, error } = await supabase
    .from(TABLA)
    .update({ saldo_pendiente: saldo, estado: saldo === 0 ? "pagado" : "abonado" })
    .eq("id", fiado.id)
    .select()
    .single();
  if (error) throw error;
  return fiadoSchema.parse(data);
}
