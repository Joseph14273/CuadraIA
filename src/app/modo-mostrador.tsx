import { useKeepAwake } from "expo-keep-awake";
import * as Speech from "expo-speech";
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * Placeholder del modo mostrador.
 * Mantiene la pantalla encendida mientras está abierto y, más adelante,
 * escuchará la palabra de activación "Cuadra" (feature: voz-mostrador).
 */
export default function ModoMostradorScreen() {
  useKeepAwake();

  const probarVoz = () => {
    Speech.speak("Cuadra lista para vender", { language: "es-EC" });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Di “Cuadra” para empezar</Text>
      <Text style={styles.subtitulo}>
        La pantalla se mantiene encendida mientras este modo está activo.
      </Text>
      <Pressable style={styles.boton} onPress={probarVoz}>
        <Text style={styles.botonTexto}>Probar voz</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 },
  titulo: { fontSize: 26, fontWeight: "700", textAlign: "center" },
  subtitulo: { fontSize: 15, opacity: 0.7, textAlign: "center" },
  boton: { marginTop: 16, backgroundColor: "#208AEF", paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12 },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
