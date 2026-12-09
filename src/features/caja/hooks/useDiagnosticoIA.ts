import { useCallback, useEffect, useState } from "react";

import { ErrorIA } from "@/shared/lib/ia";

import type { Movimiento } from "../schemas/movimiento.schema";
import { generarDiagnostico } from "../services/diagnostico.service";
import type { Periodo } from "../services/kpis.service";

/** Diagnóstico IA bajo demanda (botón), para no gastar cuota en cada recarga. */
export function useDiagnosticoIA(movimientos: Movimiento[], porCobrar: number, periodo: Periodo) {
  const [consejo, setConsejo] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Al cambiar de periodo, el consejo anterior ya no aplica.
  useEffect(() => {
    setConsejo(null);
    setError(null);
  }, [periodo]);

  const analizar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setConsejo(await generarDiagnostico(movimientos, porCobrar, periodo));
    } catch (e) {
      setError(e instanceof ErrorIA ? e.message : "No pude generar el diagnóstico. Inténtalo de nuevo.");
    } finally {
      setCargando(false);
    }
  }, [movimientos, porCobrar, periodo]);

  return { consejo, cargando, error, analizar };
}
