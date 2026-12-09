import Ionicons from "@expo/vector-icons/Ionicons";
import { useKeepAwake } from "expo-keep-awake";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { StatusBar } from "expo-status-bar";
import { useCallback } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BotonVozCentral } from "@/features/voz-mostrador/components/BotonVozCentral";
import { EntradaOrden } from "@/features/voz-mostrador/components/EntradaOrden";
import { ResumenOrden } from "@/features/voz-mostrador/components/ResumenOrden";
import { ESTADO_VISUAL, TEMA } from "@/features/voz-mostrador/components/temaMostrador";
import { useGrabadoraVoz } from "@/features/voz-mostrador/hooks/useGrabadoraVoz";
import { useOrdenVoz, type EstadoMostrador } from "@/features/voz-mostrador/hooks/useOrdenVoz";
import { useReconocimientoVoz } from "@/features/voz-mostrador/hooks/useReconocimientoVoz";
import type { AudioIA } from "@/shared/lib/ia";

/** Pantalla estrella: asistente de voz "Cuadra" para el mostrador. */
export default function ModoMostradorScreen() {
  // La pantalla nunca se apaga mientras está abierta. En web el navegador puede tardar
  // en activar el bloqueo; si se sale antes, no es un error.
  useKeepAwake(undefined, { suppressDeactivateWarnings: true });

  const orden = useOrdenVoz();
  const { procesar } = orden;

  const procesarTexto = useCallback((texto: string) => void procesar({ tipo: "texto", texto }), [procesar]);
  const procesarAudio = useCallback((audio: AudioIA) => void procesar({ tipo: "audio", audio }), [procesar]);

  // Voz híbrida: reconocimiento en vivo (development build o Chrome) si existe;
  // si no (Expo Go), se graba el audio y Gemini lo escucha.
  const reconocimiento = useReconocimientoVoz({ alTerminar: procesarTexto });
  const grabadora = useGrabadoraVoz({ alTerminar: procesarAudio });
  const voz = reconocimiento.disponible ? reconocimiento : grabadora;

  const estado: EstadoMostrador = voz.escuchando ? "escuchando" : orden.estado;
  const visual = ESTADO_VISUAL[estado];
  const ocupado = estado === "procesando" || estado === "escuchando";

  const alTocarBoton = () => {
    if (estado === "escuchando") {
      voz.detener();
      return;
    }
    Speech.stop(); // que el micrófono no escuche la respuesta anterior
    if (estado === "confirmando") {
      orden.nuevaOrden();
      if (!voz.disponible) return;
    }
    void voz.iniciar(); // si no hay micrófono, muestra el aviso para usar el texto
  };

  return (
    <SafeAreaView style={styles.pantalla}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.barra}>
          <Pressable onPress={() => router.back()} hitSlop={12} accessibilityRole="button" accessibilityLabel="Salir">
            <Ionicons name="close" size={28} color={TEMA.texto} />
          </Pressable>
          <Text style={styles.marca}>Cuadra</Text>
          <View style={styles.proveedor}>
            {orden.proveedor ? (
              <Text style={styles.proveedorTexto}>vía {orden.proveedor === "gemini" ? "Gemini" : "OpenRouter"}</Text>
            ) : null}
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <BotonVozCentral estado={estado} onPress={alTocarBoton} />
          <Text style={[styles.titulo, { color: visual.color }]}>{visual.titulo}</Text>
          <Text style={styles.ayuda}>
            {estado === "listo" && !voz.disponible ? "Micrófono no disponible aquí: escribe o toca un ejemplo" : visual.ayuda}
          </Text>

          {voz.escuchando && voz.parcial ? (
            <Text style={voz.motor === "grabacion" ? styles.ayuda : styles.transcripcion}>
              {voz.motor === "grabacion" ? voz.parcial : `“${voz.parcial}”`}
            </Text>
          ) : null}
          {!voz.escuchando && estado === "procesando" && !orden.textoOrden ? (
            <Text style={styles.ayuda}>Escuchando tu audio…</Text>
          ) : null}
          {!voz.escuchando && orden.textoOrden && estado !== "listo" ? (
            <Text style={styles.transcripcion}>“{orden.textoOrden}”</Text>
          ) : null}

          {voz.error ? <Text style={styles.error}>{voz.error}</Text> : null}
          {orden.error ? <Text style={styles.error}>{orden.error}</Text> : null}

          {orden.respuesta ? (
            <View style={styles.respuesta}>
              <Ionicons name="volume-high" size={18} color={TEMA.texto} />
              <Text style={styles.respuestaTexto}>{orden.respuesta}</Text>
            </View>
          ) : null}

          {orden.resultados.length > 0 ? (
            <ResumenOrden resultados={orden.resultados} deshaciendo={orden.deshaciendo} onDeshacer={orden.deshacer} />
          ) : null}
        </ScrollView>

        <View style={styles.pie}>
          <EntradaOrden deshabilitado={ocupado} onEnviar={procesarTexto} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: TEMA.fondo },
  flex: { flex: 1 },
  barra: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 8 },
  marca: { color: TEMA.texto, fontSize: 18, fontWeight: "800", letterSpacing: 1 },
  proveedor: { minWidth: 28, alignItems: "flex-end" },
  proveedorTexto: { color: TEMA.textoSuave, fontSize: 12 },
  contenido: { alignItems: "center", paddingHorizontal: 20, paddingBottom: 24, gap: 10 },
  titulo: { fontSize: 28, fontWeight: "800", textAlign: "center" },
  ayuda: { color: TEMA.textoSuave, fontSize: 15, textAlign: "center" },
  transcripcion: { color: TEMA.texto, fontSize: 18, fontStyle: "italic", textAlign: "center", marginTop: 4 },
  error: { color: TEMA.error, fontSize: 15, textAlign: "center" },
  respuesta: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: TEMA.superficie,
    borderRadius: 14,
    padding: 14,
    width: "100%",
    marginTop: 4,
  },
  respuestaTexto: { flex: 1, color: TEMA.texto, fontSize: 16, lineHeight: 22 },
  pie: { padding: 16, borderTopWidth: 1, borderTopColor: TEMA.borde, backgroundColor: TEMA.fondo },
});
