import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

/** Placeholder del Dashboard / Caja (feature: caja). */
export default function CajaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Caja</Text>
      <Text style={styles.subtitulo}>Aquí irá el resumen del día: ingresos, egresos y saldo.</Text>
      <Link href="/modo-mostrador" style={styles.link}>
        Abrir modo mostrador
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 },
  titulo: { fontSize: 24, fontWeight: "700" },
  subtitulo: { fontSize: 15, opacity: 0.7, textAlign: "center" },
  link: { marginTop: 8, fontSize: 16, color: "#208AEF", fontWeight: "600" },
});
