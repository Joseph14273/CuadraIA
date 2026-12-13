import { Sparkles } from "lucide-react-native";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/shared/theme/colors";

type Props = {
  consejo: string | null;
  cargando: boolean;
  error: string | null;
  onAnalizar: () => void;
};

export function TarjetaDiagnosticoIA({ consejo, cargando, error, onAnalizar }: Props) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.encabezado}>
        <Sparkles size={18} color={colors.espresso} />
        <Text style={styles.titulo}>Diagnóstico rápido IA</Text>
      </View>

      {cargando ? (
        <View style={styles.fila}>
          <ActivityIndicator color={colors.espresso} />
          <Text style={styles.texto}>Analizando tus movimientos…</Text>
        </View>
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : consejo ? (
        <Text style={styles.consejo}>{consejo}</Text>
      ) : (
        <Text style={styles.texto}>Toca "Analizar" y te doy un consejo según tus ventas y gastos.</Text>
      )}

      <Pressable
        style={({ pressed }) => [styles.boton, (pressed || cargando) && styles.botonPresionado]}
        onPress={onAnalizar}
        disabled={cargando}
        accessibilityRole="button"
      >
        <Text style={styles.botonTexto}>{consejo || error ? "Volver a analizar" : "Analizar"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: { backgroundColor: colors.surfaceElevated, borderRadius: 16, padding: 16, gap: 10, marginBottom: 12 },
  encabezado: { flexDirection: "row", alignItems: "center", gap: 6 },
  titulo: { fontSize: 15, fontWeight: "700", color: colors.espresso },
  fila: { flexDirection: "row", alignItems: "center", gap: 8 },
  texto: { fontSize: 14, color: colors.textSecondary },
  consejo: { fontSize: 16, lineHeight: 22, color: colors.textPrimary, fontWeight: "500" },
  error: { fontSize: 14, color: colors.dangerText },
  boton: { alignSelf: "flex-start", backgroundColor: colors.espresso, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  botonPresionado: { opacity: 0.7 },
  botonTexto: { color: colors.onDark, fontWeight: "700", fontSize: 14 },
});
