import { Mic } from "lucide-react-native";
import { Pressable, StyleSheet, Text } from "react-native";

import { colors } from "@/shared/theme/colors";

/** Botón flotante que abre el modo mostrador. */
export function BotonModoMostrador({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.boton, pressed && styles.presionado]}
      accessibilityRole="button"
      accessibilityLabel="Activar modo mostrador por voz"
    >
      <Mic size={22} color={colors.onDark} />
      <Text style={styles.texto}>Activar Modo Mostrador</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    position: "absolute",
    bottom: 16,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.espresso,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  presionado: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  texto: { color: colors.onDark, fontSize: 16, fontWeight: "700" },
});
