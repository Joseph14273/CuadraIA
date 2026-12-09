import type { EstadoMostrador } from "../hooks/useOrdenVoz";

/** Tema oscuro de alto contraste del modo mostrador. */
export const TEMA = {
  fondo: "#0B0F14",
  superficie: "#151B23",
  superficieAlta: "#1F2733",
  borde: "#2A3441",
  texto: "#F9FAFB",
  textoSuave: "#9CA3AF",
  venta: "#34D399",
  gasto: "#F87171",
  fiado: "#FBBF24",
  abono: "#60A5FA",
  error: "#F87171",
} as const;

export const ESTADO_VISUAL: Record<EstadoMostrador, { color: string; titulo: string; ayuda: string }> = {
  listo: { color: "#208AEF", titulo: "Toca y di tu orden", ayuda: "“Cuadra, vendí 3 empanadas a 1.25”" },
  escuchando: { color: "#10B981", titulo: "Te escucho…", ayuda: "Toca otra vez cuando termines" },
  procesando: { color: "#F59E0B", titulo: "Anotando…", ayuda: "Interpretando y guardando tu orden" },
  confirmando: { color: "#22C55E", titulo: "¡Listo!", ayuda: "Revisa lo registrado o toca para otra orden" },
};
