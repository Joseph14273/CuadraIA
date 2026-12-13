import * as Speech from "expo-speech";
import { useCallback, useEffect, useState } from "react";

import { ErrorIA, type AudioIA, type ProveedorIA } from "@/shared/lib/ia";

import type { ProductoInventario } from "../schemas/tablasNegocio.schema";
import {
  deshacerOperacion,
  ejecutarOrdenVoz,
  resumenHablado,
  type OperacionEjecutada,
} from "../services/ejecutarOrdenVoz.service";
import { interpretarAudioVoz, interpretarOrdenVoz, type OrdenInterpretada } from "../services/iaParser.service";
import { listarInventario } from "../services/inventarioNegocio.service";

export type EstadoMostrador = "listo" | "escuchando" | "procesando" | "confirmando";

/** Una orden puede llegar escrita (texto, ejemplo o voz en vivo) o como audio grabado. */
export type EntradaOrden = { tipo: "texto"; texto: string } | { tipo: "audio"; audio: AudioIA };

const OPCIONES_VOZ = { language: "es-ES", rate: 1.0 } as const;

/** Lee en voz alta cortando lo que se estuviera diciendo. */
export function hablar(texto: string) {
  Speech.stop();
  Speech.speak(texto, OPCIONES_VOZ);
}

/**
 * Flujo completo de una orden: interpretar con IA → registrar en Supabase →
 * mostrar tarjetas → responder hablando. También permite deshacer operaciones.
 */
export function useOrdenVoz() {
  const [estado, setEstado] = useState<EstadoMostrador>("listo");
  const [inventario, setInventario] = useState<ProductoInventario[]>([]);
  const [resultados, setResultados] = useState<OperacionEjecutada[]>([]);
  const [respuesta, setRespuesta] = useState("");
  /** Texto de la orden en curso: lo escrito o lo que la IA escuchó en el audio. */
  const [textoOrden, setTextoOrden] = useState("");
  const [proveedor, setProveedor] = useState<ProveedorIA | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deshaciendo, setDeshaciendo] = useState<string | null>(null);

  const recargarInventario = useCallback(async () => {
    try {
      const productos = await listarInventario();
      setInventario(productos);
      return productos;
    } catch {
      // Sin inventario la IA igual funciona si el dueño dice los precios.
      return [];
    }
  }, []);

  useEffect(() => {
    void recargarInventario();
    return () => {
      Speech.stop();
    };
  }, [recargarInventario]);

  const procesar = useCallback(
    async (entrada: EntradaOrden) => {
      setEstado("procesando");
      setError(null);
      setResultados([]);
      setRespuesta("");
      setTextoOrden(entrada.tipo === "texto" ? entrada.texto : "");
      try {
        const orden: OrdenInterpretada =
          entrada.tipo === "texto"
            ? await interpretarOrdenVoz(entrada.texto, inventario)
            : await interpretarAudioVoz(entrada.audio, inventario);
        setProveedor(orden.proveedor);
        if (orden.transcripcion) setTextoOrden(orden.transcripcion);

        if (orden.operaciones.length === 0) {
          setRespuesta(orden.respuestaHablada);
          hablar(orden.respuestaHablada);
          setEstado("listo");
          return;
        }

        const ejecutadas = await ejecutarOrdenVoz(orden.operaciones, inventario);
        const textoFinal = resumenHablado(ejecutadas, orden.respuestaHablada);
        setResultados(ejecutadas);
        setRespuesta(textoFinal);
        hablar(textoFinal);
        setEstado("confirmando");
        void recargarInventario(); // stock actualizado para la próxima orden
      } catch (e) {
        const mensaje =
          e instanceof ErrorIA || e instanceof Error ? e.message : "Algo salió mal. Inténtalo de nuevo.";
        // En desarrollo se muestra también el motivo técnico (qué respondió cada proveedor).
        const detalle =
          __DEV__ && e instanceof ErrorIA && Array.isArray(e.detalle) ? `\n\n[detalle] ${e.detalle.join(" | ")}` : "";
        if (__DEV__) console.warn("[IA] Error procesando la orden", e instanceof ErrorIA ? e.detalle : e);
        setError(mensaje + detalle);
        hablar(mensaje);
        setEstado("listo");
      }
    },
    [inventario, recargarInventario],
  );

  const deshacer = useCallback(
    async (clave: string) => {
      const objetivo = resultados.find((r) => r.clave === clave);
      if (!objetivo) return;
      setDeshaciendo(clave);
      try {
        const deshecha = await deshacerOperacion(objetivo);
        setResultados((prev) => prev.map((r) => (r.clave === clave ? deshecha : r)));
        hablar(`Listo, borré ${objetivo.operacion.concepto}.`);
        void recargarInventario();
      } catch {
        setError(`No pude deshacer ${objetivo.operacion.concepto}. Revisa tu conexión.`);
      } finally {
        setDeshaciendo(null);
      }
    },
    [resultados, recargarInventario],
  );

  /** Vuelve a la pantalla inicial para una nueva orden. */
  const nuevaOrden = useCallback(() => {
    Speech.stop();
    setResultados([]);
    setRespuesta("");
    setTextoOrden("");
    setError(null);
    setEstado("listo");
  }, []);

  return {
    estado,
    setEstado,
    inventario,
    resultados,
    respuesta,
    textoOrden,
    proveedor,
    error,
    deshaciendo,
    procesar,
    deshacer,
    nuevaOrden,
  };
}
