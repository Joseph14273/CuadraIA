import { useMemo } from "react";

import type { Movimiento } from "../schemas/movimiento.schema";
import { calcularKpis, type KpisCaja } from "../services/kpis.service";

export type { KpisCaja, Periodo } from "../services/kpis.service";
export { ETIQUETAS_PERIODO, inicioDePeriodo } from "../services/kpis.service";

/** KPIs recalculados solo cuando cambian los movimientos o la deuda. */
export function useKpisCaja(movimientos: Movimiento[], porCobrar: number): KpisCaja {
  return useMemo(() => calcularKpis(movimientos, porCobrar), [movimientos, porCobrar]);
}
