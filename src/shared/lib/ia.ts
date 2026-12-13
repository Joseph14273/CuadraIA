import type { z } from "zod";

/**
 * Cliente de IA con respaldo automático:
 *   1) Gemini (Google AI Studio)  →  2) OpenRouter si Gemini falla.
 *   Con audio solo se usa Gemini (es el que puede escucharlo).
 *
 * Gemini se salta si: no hay key, error de red, timeout, 429 (cuota),
 * error del servidor, respuesta vacía o JSON que no pasa el schema de Zod.
 * El usuario no se entera de la caída: solo ve el resultado.
 */

// Modelos: cámbialos aquí si Google u OpenRouter retiran alguno.
const MODELO_GEMINI = "gemini-3.5-flash";
const MODELO_OPENROUTER = "openrouter/free"; // elige un modelo gratuito disponible
const TIMEOUT_MS = 15_000;
const TIMEOUT_AUDIO_MS = 30_000; // subir y escuchar audio tarda más

const GEMINI_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const OPENROUTER_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY;

export type ProveedorIA = "gemini" | "openrouter";

export type RespuestaIA<T> = {
  datos: T;
  proveedor: ProveedorIA;
};

/** Error con un mensaje que se puede mostrar tal cual al usuario. */
export class ErrorIA extends Error {
  constructor(
    mensaje: string,
    readonly detalle?: unknown,
  ) {
    super(mensaje);
    this.name = "ErrorIA";
  }
}

/** Audio en base64 para que la IA lo escuche (solo Gemini acepta audio). */
export type AudioIA = {
  base64: string;
  /** p. ej. "audio/m4a" (Android/iOS) o "audio/webm" (navegador). */
  mimeType: string;
};

type PeticionIA<S extends z.ZodType> = {
  /** Instrucciones de sistema: rol, reglas y formato JSON esperado. */
  instrucciones: string;
  /** Mensaje del usuario (la orden, los datos a analizar…). */
  mensaje: string;
  /** Audio opcional que acompaña al mensaje. */
  audio?: AudioIA;
  /** Schema con el que se valida la respuesta de cualquiera de los dos proveedores. */
  schema: S;
  temperatura?: number;
};

export async function generarJSON<S extends z.ZodType>(peticion: PeticionIA<S>): Promise<RespuestaIA<z.output<S>>> {
  const fallos: string[] = [];

  if (GEMINI_KEY) {
    try {
      const texto = await llamarGemini(peticion);
      return { datos: validar(texto, peticion.schema), proveedor: "gemini" };
    } catch (error) {
      fallos.push(`Gemini: ${describirError(error)}`);
      if (__DEV__) console.warn("[IA] Gemini falló, usando OpenRouter.", error);
    }
  } else {
    fallos.push("Gemini: falta EXPO_PUBLIC_GEMINI_API_KEY");
  }

  if (peticion.audio) {
    // El respaldo gratuito de OpenRouter no garantiza modelos que escuchen audio.
    throw new ErrorIA("No pude entender el audio. Inténtalo otra vez o escribe la orden.", fallos);
  }

  if (OPENROUTER_KEY) {
    try {
      const texto = await llamarOpenRouter(peticion);
      return { datos: validar(texto, peticion.schema), proveedor: "openrouter" };
    } catch (error) {
      fallos.push(`OpenRouter: ${describirError(error)}`);
      if (__DEV__) console.warn("[IA] OpenRouter también falló.", error);
    }
  } else {
    fallos.push("OpenRouter: falta EXPO_PUBLIC_OPENROUTER_API_KEY");
  }

  throw new ErrorIA("No pude conectarme con la IA. Revisa tu internet e inténtalo de nuevo.", fallos);
}

// ───────────────────────── Proveedores ─────────────────────────

async function llamarGemini({ instrucciones, mensaje, audio, temperatura = 0.2 }: PeticionIA<z.ZodType>): Promise<string> {
  const partes: object[] = [];
  if (audio) partes.push({ inlineData: { mimeType: audio.mimeType, data: audio.base64 } });
  partes.push({ text: mensaje });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODELO_GEMINI}:generateContent`;
  const respuesta = await fetchConTimeout(url, audio ? TIMEOUT_AUDIO_MS : TIMEOUT_MS, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY ?? "" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: instrucciones }] },
      contents: [{ role: "user", parts: partes }],
      generationConfig: { responseMimeType: "application/json", temperature: temperatura },
    }),
  });

  const json = (await respuesta.json()) as {
    candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  };
  const texto = json.candidates?.[0]?.content?.parts
    ?.filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("");
  if (!texto) throw new Error("Gemini devolvió una respuesta vacía");
  return texto;
}

async function llamarOpenRouter({ instrucciones, mensaje, temperatura = 0.2 }: PeticionIA<z.ZodType>): Promise<string> {
  const respuesta = await fetchConTimeout("https://openrouter.ai/api/v1/chat/completions", TIMEOUT_MS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_KEY ?? ""}`,
      "X-Title": "CuadraIA",
    },
    body: JSON.stringify({
      model: MODELO_OPENROUTER,
      messages: [
        { role: "system", content: `${instrucciones}\n\nResponde SOLO con el objeto JSON, sin texto adicional.` },
        { role: "user", content: mensaje },
      ],
      response_format: { type: "json_object" },
      temperature: temperatura,
    }),
  });

  const json = (await respuesta.json()) as { choices?: { message?: { content?: string | null } }[] };
  const texto = json.choices?.[0]?.message?.content;
  if (!texto) throw new Error("OpenRouter devolvió una respuesta vacía");
  return texto;
}

// ───────────────────────── Utilidades ─────────────────────────

class ErrorHTTP extends Error {
  constructor(readonly status: number, cuerpo: string) {
    super(`HTTP ${status}${status === 429 ? " (cuota excedida)" : ""}: ${cuerpo.slice(0, 200)}`);
    this.name = "ErrorHTTP";
  }
}

async function fetchConTimeout(url: string, timeoutMs: number, init: RequestInit): Promise<Response> {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), timeoutMs);
  try {
    const respuesta = await fetch(url, { ...init, signal: controlador.signal });
    if (!respuesta.ok) throw new ErrorHTTP(respuesta.status, await respuesta.text().catch(() => ""));
    return respuesta;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Tiempo de espera agotado (${timeoutMs / 1000} s)`);
    }
    throw error;
  } finally {
    clearTimeout(temporizador);
  }
}

/** Extrae el JSON aunque el modelo lo envuelva en ```json … ``` o agregue texto. */
export function extraerJSON(texto: string): unknown {
  const limpio = texto.replace(/```(?:json)?/gi, "").trim();
  try {
    return JSON.parse(limpio);
  } catch {
    const inicio = limpio.indexOf("{");
    const fin = limpio.lastIndexOf("}");
    if (inicio === -1 || fin <= inicio) throw new Error("La respuesta no contiene JSON");
    return JSON.parse(limpio.slice(inicio, fin + 1));
  }
}

function validar<S extends z.ZodType>(texto: string, schema: S): z.output<S> {
  const resultado = schema.safeParse(extraerJSON(texto));
  if (!resultado.success) {
    throw new Error(`JSON inválido según Zod: ${resultado.error.issues.map((i) => i.message).join("; ")}`);
  }
  return resultado.data;
}

function describirError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
