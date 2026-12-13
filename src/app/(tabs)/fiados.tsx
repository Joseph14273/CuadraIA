import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FiadosScreen } from "@/features/fiados/screens/FiadosScreen";
import { colors } from "@/shared/theme/colors";

/** Pestaña Fiados: muestra la pantalla del feature fiados (Integrante 2). */
export default function FiadosTab() {
  return (
    <SafeAreaView style={styles.pantalla} edges={["top"]}>
      <FiadosScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.background },
});