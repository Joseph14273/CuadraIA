import { Mic, PenLine } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import { esAbono, type Movimiento } from "../schemas/movimiento.schema";
import { colors } from "@/shared/theme/colors";

const ESTILO_TIPO = {
  venta: { etiqueta: "Venta", color: colors.successText, fondo: colors.successBg, signo: "+" },
  abono: { etiqueta: "Abono", color: colors.successText, fondo: colors.successBg, signo: "+" },
  gasto: { etiqueta: "Gasto", color: colors.dangerText, fondo: colors.dangerBg, signo: "−" },
  fiado: { etiqueta: "Fiado", color: colors.warningText, fondo: colors.warningBg, signo: "" },
} as const;

function hora(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit" });
}

export function ItemMovimiento({ movimiento }: { movimiento: Movimiento }) {
  const estilo = ESTILO_TIPO[esAbono(movimiento) ? "abono" : movimiento.tipo];
  const porVoz = movimiento.origen === "voz";
  const detalle =
    movimiento.cantidad !== 1 ? `${movimiento.cantidad} × ${formatearDinero(movimiento.precio_unitario)}` : null;

  return (
    <View style={styles.fila}>
      <View style={styles.info}>
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: estilo.fondo }]}>
            <Text style={[styles.badgeTexto, { color: estilo.color }]}>{estilo.etiqueta}</Text>
          </View>
          <View style={styles.origen} accessibilityLabel={porVoz ? "Registrado por voz" : "Registrado a mano"}>
            {porVoz ? <Mic size={12} color={colors.textMuted} /> : <PenLine size={12} color={colors.textMuted} />}
            <Text style={styles.origenTexto}>{porVoz ? "Voz" : "Manual"}</Text>
          </View>
          <Text style={styles.hora}>{hora(movimiento.creado_en)}</Text>
        </View>
        <Text style={styles.concepto} numberOfLines={1}>
          {movimiento.concepto}
        </Text>
        {detalle || movimiento.cliente ? (
          <Text style={styles.secundario} numberOfLines={1}>
            {[detalle, movimiento.cliente ? `Cliente: ${movimiento.cliente}` : null].filter(Boolean).join("  ·  ")}
          </Text>
        ) : null}
      </View>
      <Text style={[styles.monto, { color: estilo.color }]}>
        {estilo.signo}
        {formatearDinero(movimiento.total)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  info: { flex: 1, gap: 4 },
  badges: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeTexto: { fontSize: 12, fontWeight: "700" },
  origen: { flexDirection: "row", alignItems: "center", gap: 3 },
  origenTexto: { fontSize: 12, color: colors.textMuted },
  hora: { fontSize: 12, color: colors.textMuted, marginLeft: "auto" },
  concepto: { fontSize: 16, fontWeight: "600", color: colors.textPrimary },
  secundario: { fontSize: 13, color: colors.textMuted },
  monto: { fontSize: 17, fontWeight: "800" },
});
