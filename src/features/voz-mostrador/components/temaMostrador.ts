import { colors } from "@/shared/theme/colors";

import type { EstadoMostrador } from "../hooks/useOrdenVoz";

/**
 * Tema oscuro del modo mostrador hecho SOLO con la paleta de la app (shared/theme/colors).
 * Fondo café espresso y texto crema para alto contraste en el mostrador; los colores
 * de estado usan las versiones claras (Bg) para que se lean sobre el fondo oscuro.
 */
export const TEMA = {
  fondo: colors.espressoDark,
  superficie: colors.espresso,
  superficieAlta: colors.plomo,
  borde: colors.canela,
  texto: colors.onDark,
  textoSuave: colors.border,
  venta: colors.successBg,
  gasto: colors.dangerBg,
  fiado: colors.warningBg,
  abono: colors.surfacePlomo,
  error: colors.dangerBg,
  accion: colors.canela,
} as const;

/**
 * Color del botón central (y del título) según el estado, más el color del ícono dentro
 * del botón: crema sobre canela, café oscuro sobre verde/ámbar para que siempre contraste.
 */
export const ESTADO_VISUAL: Record<EstadoMostrador, { color: string; icono: string; titulo: string; ayuda: string }> = {
  listo: { color: colors.canela, icono: colors.onDark, titulo: "Toca y di tu orden", ayuda: "“Cuadra, vendí 3 empanadas a 1.25”" },
  escuchando: { color: colors.successBorder, icono: colors.espressoDark, titulo: "Te escucho…", ayuda: "Toca otra vez cuando termines" },
  procesando: { color: colors.warningBorder, icono: colors.espressoDark, titulo: "Anotando…", ayuda: "Interpretando y guardando tu orden" },
  confirmando: { color: colors.successBorder, icono: colors.espressoDark, titulo: "¡Listo!", ayuda: "Revisa lo registrado o toca para otra orden" },
};
