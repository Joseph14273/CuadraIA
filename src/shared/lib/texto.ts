/**
 * Normaliza un texto para comparar nombres dichos por voz:
 * minúsculas, sin tildes, sin signos y con espacios simples.
 * "  Empanadas de Queso! " → "empanadas de queso"
 */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9ñ\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Quita el plural simple de cada palabra para comparar productos:
 * "empanadas" → "empanada", "panes" → "pan", "limones" → "limon", "leches" → "leche".
 */
export function singularizar(texto: string): string {
  return normalizarTexto(texto)
    .split(" ")
    .map((palabra) => {
      // pan-es, papel-es, limon-es, flor-es: el singular termina en consonante.
      if (palabra.length > 4 && /[lnrdjy]es$/.test(palabra)) return palabra.slice(0, -2);
      if (palabra.length > 3 && palabra.endsWith("s")) return palabra.slice(0, -1);
      return palabra;
    })
    .join(" ");
}

/** "doña rosa" → "Doña Rosa" */
export function capitalizarNombre(nombre: string): string {
  return nombre
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((p) => p.charAt(0).toLocaleUpperCase("es") + p.slice(1).toLocaleLowerCase("es"))
    .join(" ");
}

/** Redondea a centavos evitando errores de coma flotante (0.1 + 0.2). */
export function redondearDinero(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/** 3.5 → "$3.50" */
export function formatearDinero(valor: number): string {
  return `$${redondearDinero(valor).toFixed(2)}`;
}
