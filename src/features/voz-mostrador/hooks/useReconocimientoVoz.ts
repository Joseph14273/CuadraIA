import { requireOptionalNativeModule } from "expo";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

/**
 * Reconocimiento de voz híbrido, a prueba de Expo Go:
 *
 * - "nativo": si la app es un development build con `expo-speech-recognition`
 *   instalado, se usa su módulo nativo (se detecta sin importar el paquete,
 *   así que Expo Go no se rompe si no está).
 * - "web": en el navegador usa la Web Speech API (Chrome/Edge).
 * - "no-disponible": Expo Go u otros casos → la pantalla usa el campo de texto.
 *
 * Para activar el modo nativo:
 *   npx expo install expo-speech-recognition
 *   (agregar "expo-speech-recognition" a plugins en app.json y crear un development build)
 */

type MotorVoz = "nativo" | "web" | "no-disponible";

type EventoResultado = { isFinal: boolean; results: { transcript: string }[] };
type EventoError = { error: string; message?: string };
type Suscripcion = { remove(): void };

type ModuloVozNativo = {
  requestPermissionsAsync(): Promise<{ granted: boolean }>;
  start(opciones: { lang: string; interimResults: boolean; continuous: boolean }): void;
  stop(): void;
  abort(): void;
  addListener(evento: "result", cb: (e: EventoResultado) => void): Suscripcion;
  addListener(evento: "error", cb: (e: EventoError) => void): Suscripcion;
  addListener(evento: "end", cb: () => void): Suscripcion;
};

// Mínimo de la Web Speech API que se usa (no viene en los tipos de React Native).
type ReconocedorWeb = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type ConstructorReconocedorWeb = new () => ReconocedorWeb;

const moduloNativo =
  Platform.OS === "web" ? null : requireOptionalNativeModule<ModuloVozNativo>("ExpoSpeechRecognition");

function obtenerReconocedorWeb(): ConstructorReconocedorWeb | null {
  if (Platform.OS !== "web") return null;
  const global = globalThis as unknown as {
    SpeechRecognition?: ConstructorReconocedorWeb;
    webkitSpeechRecognition?: ConstructorReconocedorWeb;
  };
  return global.SpeechRecognition ?? global.webkitSpeechRecognition ?? null;
}

const MOTOR: MotorVoz = moduloNativo ? "nativo" : obtenerReconocedorWeb() ? "web" : "no-disponible";

const IDIOMA = "es-EC";

const MENSAJES_ERROR: Record<string, string> = {
  "not-allowed": "Necesito permiso para usar el micrófono.",
  "no-speech": "No escuché nada. Acércate al micrófono e inténtalo otra vez.",
  "audio-capture": "No encontré un micrófono disponible.",
  network: "El reconocimiento de voz necesita internet.",
};

export function useReconocimientoVoz(opciones: { alTerminar: (texto: string) => void }) {
  const [escuchando, setEscuchando] = useState(false);
  const [parcial, setParcial] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Ref para llamar siempre al callback más reciente sin re-suscribir eventos.
  const alTerminarRef = useRef(opciones.alTerminar);
  useEffect(() => {
    alTerminarRef.current = opciones.alTerminar;
  }, [opciones.alTerminar]);
  const textoFinalRef = useRef("");
  const reconocedorWebRef = useRef<ReconocedorWeb | null>(null);

  const terminar = useCallback(() => {
    setEscuchando(false);
    const texto = textoFinalRef.current.trim();
    textoFinalRef.current = "";
    setParcial("");
    if (texto) alTerminarRef.current(texto);
  }, []);

  const manejarError = useCallback((codigo: string) => {
    if (codigo === "aborted") return;
    setError(MENSAJES_ERROR[codigo] ?? "No pude escucharte. Usa el campo de texto.");
    textoFinalRef.current = "";
    setEscuchando(false);
    setParcial("");
  }, []);

  // Eventos del módulo nativo
  useEffect(() => {
    if (!moduloNativo) return;
    const subs = [
      moduloNativo.addListener("result", (e) => {
        const texto = e.results[0]?.transcript ?? "";
        setParcial(texto);
        if (e.isFinal) textoFinalRef.current = texto;
      }),
      moduloNativo.addListener("error", (e) => manejarError(e.error)),
      moduloNativo.addListener("end", terminar),
    ];
    return () => subs.forEach((s) => s.remove());
  }, [manejarError, terminar]);

  const iniciar = useCallback(async () => {
    setError(null);
    setParcial("");
    textoFinalRef.current = "";

    if (moduloNativo) {
      const permiso = await moduloNativo.requestPermissionsAsync();
      if (!permiso.granted) {
        manejarError("not-allowed");
        return;
      }
      moduloNativo.start({ lang: IDIOMA, interimResults: true, continuous: false });
      setEscuchando(true);
      return;
    }

    const Reconocedor = obtenerReconocedorWeb();
    if (Reconocedor) {
      const reconocedor = new Reconocedor();
      reconocedor.lang = IDIOMA;
      reconocedor.interimResults = true;
      reconocedor.continuous = false;
      reconocedor.onresult = (e) => {
        const ultimo = e.results[e.results.length - 1];
        const texto = ultimo?.[0]?.transcript ?? "";
        setParcial(texto);
        if (ultimo?.isFinal) textoFinalRef.current = texto;
      };
      reconocedor.onerror = (e) => manejarError(e.error);
      reconocedor.onend = terminar;
      reconocedorWebRef.current = reconocedor;
      reconocedor.start();
      setEscuchando(true);
      return;
    }

    setError("El micrófono no está disponible aquí. Escribe la orden o usa un ejemplo.");
  }, [manejarError, terminar]);

  /** Deja de escuchar y procesa lo que se alcanzó a decir. */
  const detener = useCallback(() => {
    if (moduloNativo) moduloNativo.stop();
    else reconocedorWebRef.current?.stop();
  }, []);

  // Si se sale de la pantalla escuchando, se cancela.
  useEffect(
    () => () => {
      if (moduloNativo) moduloNativo.abort();
      else reconocedorWebRef.current?.abort();
    },
    [],
  );

  return {
    disponible: MOTOR !== "no-disponible",
    motor: MOTOR,
    escuchando,
    parcial,
    error,
    iniciar,
    detener,
  };
}
