import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BotonModoMostrador } from "@/features/caja/components/BotonModoMostrador";
import { MovimientoModal, type MovimientoParsedResult } from "@/features/caja/components/MovimientoModal";
import { COLORES } from "@/features/caja/components/colores";
import { GridKpis } from "@/features/caja/components/GridKpis";
import { HeaderNegocio } from "@/features/caja/components/HeaderNegocio";
import { ItemMovimiento } from "@/features/caja/components/ItemMovimiento";
import { TarjetaDiagnosticoIA } from "@/features/caja/components/TarjetaDiagnosticoIA";
import { useDiagnosticoIA } from "@/features/caja/hooks/useDiagnosticoIA";
import { useKpisCaja, type Periodo } from "@/features/caja/hooks/useKpisCaja";
import { useMovimientosCaja } from "@/features/caja/hooks/useMovimientosCaja";
import { registrarMovimientoManual } from "@/features/caja/services/registroManual.service";
import { ActionButton } from "@/shared/components/ActionButton";

const NOMBRE_NEGOCIO = "Mi tienda";
const ALTO_BOTON_FLOTANTE = 80;

/** Dashboard de Caja: KPIs, diagnóstico IA y lista de movimientos del periodo. */
export default function CajaScreen() {
  const [periodo, setPeriodo] = useState<Periodo>("hoy");
  const { movimientos, porCobrar, cargando, refrescando, error, refrescar } = useMovimientosCaja(periodo);
  const kpis = useKpisCaja(movimientos, porCobrar);
  const diagnostico = useDiagnosticoIA(movimientos, porCobrar, periodo);
  const [anotarVisible, setAnotarVisible] = useState(false);
  const [errorAnotar, setErrorAnotar] = useState<string | null>(null);

  const guardarManual = async (datos: MovimientoParsedResult) => {
    setErrorAnotar(null);
    try {
      await registrarMovimientoManual(datos);
      await refrescar();
    } catch (e) {
      if (__DEV__) console.warn("[Caja] Error guardando movimiento manual", e);
      setErrorAnotar(`No pude guardar "${datos.concepto}". Revisa tu conexión e inténtalo de nuevo.`);
    }
  };

  const encabezado = (
    <View>
      <HeaderNegocio nombreNegocio={NOMBRE_NEGOCIO} periodo={periodo} onCambiarPeriodo={setPeriodo} />
      <GridKpis kpis={kpis} />
      <TarjetaDiagnosticoIA
        consejo={diagnostico.consejo}
        cargando={diagnostico.cargando}
        error={diagnostico.error}
        onAnalizar={diagnostico.analizar}
      />
      <View style={styles.filaMovimientos}>
        <Text style={styles.subtitulo}>Movimientos</Text>
        <ActionButton label="+ Anotar" variant="success" onPress={() => setAnotarVisible(true)} />
      </View>
      {errorAnotar ? <Text style={styles.error}>{errorAnotar}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.pantalla} edges={["top"]}>
      <FlatList
        data={movimientos}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <ItemMovimiento movimiento={item} />}
        ListHeaderComponent={encabezado}
        ListEmptyComponent={
          cargando ? (
            <ActivityIndicator style={styles.cargando} color={COLORES.primario} />
          ) : error ? undefined : (
            <Text style={styles.vacio}>Aún no hay movimientos. Usa el modo mostrador para registrar tu primera venta.</Text>
          )
        }
        refreshControl={<RefreshControl refreshing={refrescando} onRefresh={refrescar} tintColor={COLORES.primario} />}
        contentContainerStyle={[styles.contenido, { paddingBottom: ALTO_BOTON_FLOTANTE + 24 }]}
      />
      <BotonModoMostrador onPress={() => router.push("/modo-mostrador")} />
      <MovimientoModal
        visible={anotarVisible}
        onClose={() => setAnotarVisible(false)}
        onSave={(datos) => void guardarManual(datos)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 16 },
  filaMovimientos: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4, marginBottom: 10 },
  subtitulo: { fontSize: 18, fontWeight: "700", color: COLORES.texto },
  error: { color: COLORES.gasto, marginBottom: 10 },
  cargando: { marginTop: 24 },
  vacio: { textAlign: "center", color: COLORES.textoSuave, marginTop: 16, paddingHorizontal: 24 },
});
