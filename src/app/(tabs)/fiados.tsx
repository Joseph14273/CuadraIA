import { StyleSheet, Text, View } from "react-native";

/** Placeholder de Fiados (feature: fiados). */
export default function FiadosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Fiados</Text>
      <Text style={styles.subtitulo}>Aquí irá quién debe, cuánto y desde cuándo.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 },
  titulo: { fontSize: 24, fontWeight: "700" },
  subtitulo: { fontSize: 15, opacity: 0.7, textAlign: "center" },
});
