import { useKeepAwake } from "expo-keep-awake";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * Placeholder del modo mostrador.
 * Mantiene la pantalla encendida mientras está abierto. El botón simula
 * la activación por "Cuadra" hasta que exista el reconocimiento de voz
 * (feature: voz-mostrador).
 */
export default function ModoMostradorScreen() {
  useKeepAwake();
  const [escuchando, setEscuchando] = useState(false);

  const alternarEscucha = () => {
    const activar = !escuchando;
    setEscuchando(activar);
    Speech.speak(activar ? "Cuadra lista para vender" : "Cuadra en pausa", { language: "es-EC" });
  };

  return (
    <View style={styles.container}>
      <View style={[styles.indicador, escuchando && styles.indicadorActivo]} />
      <Text style={styles.titulo}>{escuchando ? "Escuchando…" : "Di “Cuadra” para empezar"}</Text>
      <Text style={styles.subtitulo}>La pantalla se mantiene encendida mientras este modo está abierto.</Text>

      <Pressable style={[styles.boton, escuchando && styles.botonPausa]} onPress={alternarEscucha}>
        <Text style={styles.botonTexto}>{escuchando ? "Pausar" : "Activar Cuadra"}</Text>
      </Pressable>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.salir}>Salir del modo mostrador</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 14 },
  indicador: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#ccc" },
  indicadorActivo: { backgroundColor: "#1E8E3E" },
  titulo: { fontSize: 26, fontWeight: "700", textAlign: "center" },
  subtitulo: { fontSize: 15, opacity: 0.7, textAlign: "center" },
  boton: { marginTop: 12, backgroundColor: "#208AEF", paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12 },
  botonPausa: { backgroundColor: "#5F6368" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  salir: { marginTop: 8, color: "#208AEF", fontSize: 15 },
});
