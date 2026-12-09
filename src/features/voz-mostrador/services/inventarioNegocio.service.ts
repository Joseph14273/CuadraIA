/**
 * Adaptador temporal de la tabla `productos` para el modo mostrador.
 * Ver nota en ../schemas/tablasNegocio.schema.ts.
 */
import { supabase } from "@/shared/lib/supabase";
import { singularizar } from "@/shared/lib/texto";

import { productoInventarioSchema, type ProductoInventario } from "../schemas/tablasNegocio.schema";

const TABLA = "productos";

export async function listarInventario(): Promise<ProductoInventario[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("nombre");
  if (error) throw error;
  return productoInventarioSchema.array().parse(data);
}

export type CambioStock = {
  productoId: string;
  nombre: string;
  anterior: number;
  nuevo: number;
};

/**
 * Suma `delta` al stock (negativo para descontar) sin bajar de 0.
 * Lee el valor actual justo antes de escribir para no pisar cambios recientes.
 */
export async function ajustarStock(productoId: string, delta: number): Promise<CambioStock> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", productoId).single();
  if (error) throw error;
  const producto = productoInventarioSchema.parse(data);

  const nuevo = Math.max(0, Math.round(producto.stock + delta));
  const { error: errorUpdate } = await supabase
    .from(TABLA)
    .update({ stock: nuevo, actualizado_en: new Date().toISOString() })
    .eq("id", productoId);
  if (errorUpdate) throw errorUpdate;

  return { productoId, nombre: producto.nombre, anterior: producto.stock, nuevo };
}

/**
 * Busca el producto al que se refiere una operación de voz.
 * 1) Por el id que devolvió la IA, si existe en el inventario.
 * 2) Por nombre: igual en singular, o todas las palabras de uno están en el otro ("cola" ↔ "cola 500 ml").
 */
export function buscarProducto(
  concepto: string,
  inventario: ProductoInventario[],
  productoId?: string | null,
): ProductoInventario | undefined {
  if (productoId) {
    const porId = inventario.find((p) => p.id === productoId);
    if (porId) return porId;
  }

  const buscado = singularizar(concepto);
  if (!buscado) return undefined;

  const exacto = inventario.find((p) => singularizar(p.nombre) === buscado);
  if (exacto) return exacto;

  // Coincidencia por palabras completas ("empanada" ↔ "empanada de queso"),
  // así "pan" no coincide con "empanada".
  const palabrasBuscadas = buscado.split(" ");
  const parciales = inventario.filter((p) => {
    const palabrasNombre = singularizar(p.nombre).split(" ");
    const contiene = (a: string[], b: string[]) => b.every((palabra) => a.includes(palabra));
    return contiene(palabrasNombre, palabrasBuscadas) || contiene(palabrasBuscadas, palabrasNombre);
  });
  // Solo se acepta una coincidencia parcial si no es ambigua.
  return parciales.length === 1 ? parciales[0] : undefined;
}
