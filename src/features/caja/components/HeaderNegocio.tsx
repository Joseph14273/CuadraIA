import { Pressable, StyleSheet, Text, View } from "react-native";

import { ETIQUETAS_PERIODO, type Periodo } from "../services/kpis.service";
import { COLORES } from "./colores";

const PERIODOS: Periodo[] = ["hoy", "semana", "mes"];

function saludo(hora: number): string {
  if (hora < 12) return "Buenos días";
  if (hora < 19) return "Buenas tardes";
  return "Buenas noches";
}

type Props = {
  nombreNegocio: string;
  periodo: Periodo;
  onCambiarPeriodo: (periodo: Periodo) => void;
};

export function HeaderNegocio({ nombreNegocio, periodo, onCambiarPeriodo }: Props) {
  const ahora = new Date();
  const fecha = ahora.toLocaleDateString("es-EC", { weekday: "long", day: "numeric", month: "long" });

  return (
    <View style={styles.contenedor}>
      <Text style={styles.saludo}>{saludo(ahora.getHours())} 👋</Text>
      <Text style={styles.negocio}>{nombreNegocio}</Text>
      <Text style={styles.fecha}>{fecha}</Text>

      <View style={styles.filtros} accessibilityRole="tablist">
        {PERIODOS.map((p) => {
          const activo = p === periodo;
          return (
            <Pressable
              key={p}
              onPress={() => onCambiarPeriodo(p)}
              style={[styles.filtro, activo && styles.filtroActivo]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activo }}
            >
              <Text style={[styles.filtroTexto, activo && styles.filtroTextoActivo]}>{ETIQUETAS_PERIODO[p]}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 2, marginBottom: 16 },
  saludo: { fontSize: 15, color: COLORES.textoSuave },
  negocio: { fontSize: 26, fontWeight: "800", color: COLORES.texto },
  fecha: { fontSize: 14, color: COLORES.textoSuave, textTransform: "capitalize" },
  filtros: {
    flexDirection: "row",
    marginTop: 14,
    backgroundColor: COLORES.borde,
    borderRadius: 12,
    padding: 4,
  },
  filtro: { flex: 1, paddingVertical: 8, borderRadius: 9, alignItems: "center" },
  filtroActivo: { backgroundColor: COLORES.tarjeta },
  filtroTexto: { fontSize: 14, fontWeight: "600", color: COLORES.textoSuave },
  filtroTextoActivo: { color: COLORES.texto },
});
