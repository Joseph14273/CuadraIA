import { z } from "zod";

import { generarJSON } from "@/shared/lib/ia";

import { calcularKpis, ETIQUETAS_PERIODO, type Periodo } from "./kpis.service";
import { esAbono, type Movimiento } from "../schemas/movimiento.schema";

const diagnosticoSchema = z.object({
  consejo: z.string().trim().min(1).max(220),
});

const INSTRUCCIONES = `Eres un asesor financiero para dueños de tiendas de barrio en Ecuador.
Recibes el resumen de caja de un periodo y das UN consejo práctico de 1 o 2 líneas (máximo 200 caracteres).
Lenguaje sencillo, cálido y directo, sin tecnicismos ni markdown. Menciona datos concretos (producto estrella,
gastos, fiados) cuando ayuden. Ejemplo: "Tu producto estrella hoy es la empanada; cuida los gastos menores."
Devuelve SOLO este JSON: {"consejo": "..."}`;

/** Pide a la IA un consejo corto sobre los movimientos del periodo. */
export async function generarDiagnostico(
  movimientos: Movimiento[],
  porCobrar: number,
  periodo: Periodo,
): Promise<string> {
  if (movimientos.length === 0) {
    return "Todavía no hay movimientos en este periodo. Registra tu primera venta con el modo mostrador.";
  }

  const kpis = calcularKpis(movimientos, porCobrar);
  const gastosPorConcepto = new Map<string, number>();
  for (const m of movimientos) {
    if (m.tipo === "gasto") gastosPorConcepto.set(m.concepto, (gastosPorConcepto.get(m.concepto) ?? 0) + m.total);
  }

  const resumen = {
    periodo: ETIQUETAS_PERIODO[periodo],
    ventas: kpis.ventas,
    gastos: kpis.gastos,
    ganancia_neta: kpis.gananciaNeta,
    fiado_en_periodo: kpis.fiadoEnPeriodo,
    por_cobrar_total: kpis.porCobrar,
    producto_estrella: kpis.productoEstrella,
    numero_de_ventas: movimientos.filter((m) => m.tipo === "venta" && !esAbono(m)).length,
    principales_gastos: [...gastosPorConcepto.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([concepto, total]) => ({ concepto, total })),
  };

  const { datos } = await generarJSON({
    instrucciones: INSTRUCCIONES,
    mensaje: JSON.stringify(resumen),
    schema: diagnosticoSchema,
    temperatura: 0.5,
  });
  return datos.consejo;
}
