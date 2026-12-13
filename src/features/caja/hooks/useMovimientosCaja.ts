import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { totalPorCobrar } from "@/features/voz-mostrador/services/libretaFiados.service";

import type { Movimiento } from "../schemas/movimiento.schema";
import { listarMovimientos } from "../services/movimientos.service";
import { inicioDePeriodo, type Periodo } from "../services/kpis.service";

/**
 * Carga desde Supabase los movimientos del periodo y el total por cobrar.
 * Se recarga al cambiar de periodo y cada vez que la pantalla vuelve a verse
 * (por ejemplo, al regresar del modo mostrador).
 */
export function useMovimientosCaja(periodo: Periodo) {
  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);
  const [porCobrar, setPorCobrar] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [refrescando, setRefrescando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(
    async (modo: "inicial" | "refresco" = "inicial") => {
      if (modo === "refresco") setRefrescando(true);
      else setCargando(true);
      setError(null);
      try {
        const [lista, deuda] = await Promise.all([
          listarMovimientos({ desde: inicioDePeriodo(periodo) }),
          totalPorCobrar(),
        ]);
        setMovimientos(lista);
        setPorCobrar(deuda);
      } catch (e) {
        if (__DEV__) console.warn("[Caja] Error cargando movimientos", e);
        setError("No pude cargar los movimientos. Desliza hacia abajo para reintentar.");
      } finally {
        setCargando(false);
        setRefrescando(false);
      }
    },
    [periodo],
  );

  useFocusEffect(
    useCallback(() => {
      void cargar("inicial");
    }, [cargar]),
  );

  const refrescar = useCallback(() => cargar("refresco"), [cargar]);

  return { movimientos, porCobrar, cargando, refrescando, error, refrescar };
}
