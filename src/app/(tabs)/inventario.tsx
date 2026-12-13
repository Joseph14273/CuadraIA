import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { InventarioScreen } from "@/features/inventario/screens/InventarioScreen";
import { colors } from "@/shared/theme/colors";

/** Pestaña Inventario: muestra la pantalla del feature inventario (Integrante 2). */
export default function InventarioTab() {
  return (
    <SafeAreaView style={styles.pantalla} edges={["top"]}>
      <InventarioScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.background },
});