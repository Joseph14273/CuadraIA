/** Cálculos puros de la caja (sin React ni Supabase): se pueden probar y reutilizar. */
import { redondearDinero } from "@/shared/lib/texto";

import { esAbono, type Movimiento } from "../schemas/movimiento.schema";

export type Periodo = "hoy" | "semana" | "mes";

export const ETIQUETAS_PERIODO: Record<Periodo, string> = {
  hoy: "Hoy",
  semana: "Semana",
  mes: "Mes",
};

/** Inicio del periodo en hora local: hoy 00:00, lunes de esta semana, o día 1 del mes. */
export function inicioDePeriodo(periodo: Periodo, ahora: Date = new Date()): Date {
  const inicio = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  if (periodo === "semana") {
    const diasDesdeLunes = (inicio.getDay() + 6) % 7; // domingo = 6
    inicio.setDate(inicio.getDate() - diasDesdeLunes);
  } else if (periodo === "mes") {
    inicio.setDate(1);
  }
  return inicio;
}

export type KpisCaja = {
  /** Dinero que entró: ventas + abonos de fiados. */
  ventas: number;
  gastos: number;
  gananciaNeta: number;
  /** Lo que se fió dentro del periodo. */
  fiadoEnPeriodo: number;
  /** Deuda total pendiente de todos los clientes (de la libreta de fiados). */
  porCobrar: number;
  productoEstrella: { nombre: string; cantidad: number; total: number } | null;
};

export function calcularKpis(movimientos: Movimiento[], porCobrar: number): KpisCaja {
  let ventas = 0;
  let gastos = 0;
  let fiadoEnPeriodo = 0;
  const porProducto = new Map<string, { nombre: string; cantidad: number; total: number }>();

  for (const m of movimientos) {
    if (m.tipo === "venta") ventas += m.total;
    else if (m.tipo === "gasto") gastos += m.total;
    else fiadoEnPeriodo += m.total;

    if (m.tipo !== "gasto" && !esAbono(m)) {
      const clave = m.concepto.trim().toLowerCase();
      const actual = porProducto.get(clave) ?? { nombre: m.concepto, cantidad: 0, total: 0 };
      actual.cantidad += m.cantidad;
      actual.total += m.total;
      porProducto.set(clave, actual);
    }
  }

  let productoEstrella: KpisCaja["productoEstrella"] = null;
  for (const p of porProducto.values()) {
    if (!productoEstrella || p.total > productoEstrella.total) productoEstrella = p;
  }

  return {
    ventas: redondearDinero(ventas),
    gastos: redondearDinero(gastos),
    gananciaNeta: redondearDinero(ventas - gastos),
    fiadoEnPeriodo: redondearDinero(fiadoEnPeriodo),
    porCobrar: redondearDinero(porCobrar),
    productoEstrella: productoEstrella
      ? { ...productoEstrella, total: redondearDinero(productoEstrella.total) }
      : null,
  };
}
