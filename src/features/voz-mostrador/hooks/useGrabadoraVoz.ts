import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { File } from "expo-file-system";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

import type { AudioIA } from "@/shared/lib/ia";

/**
 * Voz que funciona en Expo Go: graba la orden con `expo-audio` (incluido en Expo Go)
 * y entrega el audio en base64 para que Gemini lo escuche y lo interprete.
 *
 * Toca para empezar a grabar, toca otra vez para terminar (máximo 30 s).
 * HIGH_QUALITY graba .m4a en Android/iOS y webm en el navegador: Gemini acepta ambos.
 */

const DURACION_MINIMA_MS = 700;
const DURACION_MAXIMA_MS = 30_000;

const DISPONIBLE = Platform.OS !== "web" || typeof (globalThis as { MediaRecorder?: unknown }).MediaRecorder !== "undefined";

export function useGrabadoraVoz(opciones: { alTerminar: (audio: AudioIA) => void }) {
  const grabadora = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const estadoGrabadora = useAudioRecorderState(grabadora, 250);
  const [escuchando, setEscuchando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const alTerminarRef = useRef(opciones.alTerminar);
  useEffect(() => {
    alTerminarRef.current = opciones.alTerminar;
  }, [opciones.alTerminar]);

  const grabandoRef = useRef(false);
  const inicioRef = useRef(0);
  const limiteRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const terminar = useCallback(async () => {
    if (!grabandoRef.current) return;
    grabandoRef.current = false;
    if (limiteRef.current) clearTimeout(limiteRef.current);
    setEscuchando(false);

    try {
      await grabadora.stop();
      // Devuelve el audio al altavoz para que se escuche la respuesta de Cuadra.
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => undefined);

      if (Date.now() - inicioRef.current < DURACION_MINIMA_MS) {
        setError("Fue muy corto: toca, di tu orden y toca otra vez para terminar.");
        return;
      }
      const uri = grabadora.uri;
      if (!uri) throw new Error("La grabación no tiene archivo");
      const audio = await leerAudio(uri);
      if (__DEV__) {
        console.log(`[Voz] Grabación lista: ${audio.mimeType}, ${Math.round((audio.base64.length * 3) / 4 / 1024)} KB, ${uri}`);
      }
      alTerminarRef.current(audio);
    } catch (e) {
      if (__DEV__) console.warn("[Voz] Error al terminar la grabación", e);
      const vacia = e instanceof Error && e.message.startsWith("Grabación vacía");
      setError(
        (vacia
          ? "No se grabó sonido. Revisa que el micrófono no esté tapado y que Expo Go tenga permiso de micrófono."
          : "No pude guardar la grabación. Inténtalo otra vez o escribe la orden.") +
          (__DEV__ && e instanceof Error ? `\n\n[detalle] ${e.message}` : ""),
      );
    }
  }, [grabadora]);

  const iniciar = useCallback(async () => {
    setError(null);
    if (!DISPONIBLE) {
      setError("Este navegador no puede grabar audio. Escribe la orden o usa un ejemplo.");
      return;
    }
    try {
      const permiso = await requestRecordingPermissionsAsync();
      if (!permiso.granted) {
        setError("Necesito permiso para usar el micrófono. Actívalo en los ajustes del teléfono.");
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await grabadora.prepareToRecordAsync();
      grabadora.record();

      grabandoRef.current = true;
      inicioRef.current = Date.now();
      setEscuchando(true);
      limiteRef.current = setTimeout(() => void terminar(), DURACION_MAXIMA_MS);
    } catch (e) {
      if (__DEV__) console.warn("[Voz] Error al iniciar la grabación", e);
      setError("No pude abrir el micrófono. Escribe la orden o usa un ejemplo.");
    }
  }, [grabadora, terminar]);

  const detener = useCallback(() => {
    void terminar();
  }, [terminar]);

  // Si se sale de la pantalla grabando, se descarta la grabación.
  useEffect(
    () => () => {
      if (limiteRef.current) clearTimeout(limiteRef.current);
      if (grabandoRef.current) {
        grabandoRef.current = false;
        grabadora.stop().catch(() => undefined);
      }
    },
    [grabadora],
  );

  const segundos = Math.floor((estadoGrabadora.durationMillis ?? 0) / 1000);

  return {
    disponible: DISPONIBLE,
    motor: "grabacion" as const,
    escuchando,
    parcial: escuchando ? `Grabando… ${segundos} s (toca para terminar)` : "",
    error,
    iniciar,
    detener,
  };
}

/** Menos de ~1 KB no alcanza ni para medio segundo de audio: la grabación salió vacía. */
const BYTES_MINIMOS = 1_000;

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms));

/** Lee el archivo grabado y lo convierte a base64 con su tipo MIME para Gemini. */
async function leerAudio(uri: string): Promise<AudioIA> {
  if (Platform.OS === "web") return leerAudioWeb(uri);

  // En Android/iOS se lee con expo-file-system (fetch + FileReader puede dar datos dañados).
  // Al detener, el grabador puede tardar unos milisegundos en cerrar el archivo: se espera
  // a que exista y su tamaño deje de crecer.
  const archivo = new File(uri);
  let tamanoAnterior = -1;
  for (let intento = 0; intento < 15; intento++) {
    const tamano = archivo.exists ? archivo.size : 0;
    if (tamano >= BYTES_MINIMOS && tamano === tamanoAnterior) break;
    tamanoAnterior = tamano;
    await esperar(100);
  }
  if (!archivo.exists || archivo.size < BYTES_MINIMOS) {
    throw new Error(`Grabación vacía (${archivo.exists ? archivo.size : 0} bytes)`);
  }
  const base64 = await archivo.base64();
  return { base64, mimeType: tipoMime(uri, "") };
}

/** En el navegador la grabación es un blob: se lee con FileReader. */
async function leerAudioWeb(uri: string): Promise<AudioIA> {
  const blob = await (await fetch(uri)).blob();
  if (blob.size < BYTES_MINIMOS) throw new Error(`Grabación vacía (${blob.size} bytes)`);
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(String(lector.result));
    lector.onerror = () => reject(lector.error ?? new Error("No se pudo leer el audio"));
    lector.readAsDataURL(blob);
  });
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  if (!base64) throw new Error("Audio vacío");
  return { base64, mimeType: tipoMime(uri, blob.type) };
}

/**
 * Gemini acepta audio/m4a y audio/webm, pero no audio/mp4: por eso en el teléfono
 * se decide por la extensión del archivo y no por el tipo que reporta el blob.
 */
function tipoMime(uri: string, tipoBlob: string): string {
  const extension = uri.split("?")[0].split(".").pop()?.toLowerCase();
  if (extension === "m4a" || extension === "mp4" || extension === "aac") return "audio/m4a";
  if (extension === "wav") return "audio/wav";
  if (extension === "webm") return "audio/webm";
  if (extension === "ogg") return "audio/ogg";
  const base = tipoBlob.split(";")[0].trim();
  if (base === "audio/mp4") return "audio/m4a";
  return base || "audio/webm"; // en web la uri es blob: sin extensión
}
