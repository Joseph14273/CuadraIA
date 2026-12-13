import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import { esAbono, type Movimiento } from "../schemas/movimiento.schema";
import { COLORES } from "./colores";

const ESTILO_TIPO = {
  venta: { etiqueta: "Venta", color: COLORES.venta, fondo: COLORES.ventaFondo, signo: "+" },
  abono: { etiqueta: "Abono", color: COLORES.venta, fondo: COLORES.ventaFondo, signo: "+" },
  gasto: { etiqueta: "Gasto", color: COLORES.gasto, fondo: COLORES.gastoFondo, signo: "−" },
  fiado: { etiqueta: "Fiado", color: COLORES.fiado, fondo: COLORES.fiadoFondo, signo: "" },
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
            <Ionicons name={porVoz ? "mic" : "create-outline"} size={12} color={COLORES.textoSuave} />
            <Text style={styles.origenTexto}>{porVoz ? "Voz" : "Manual"}</Text>
          </View>
          <Text style={styles.hora}>{hora(movimiento.creado_en)}</Text>
        </View>
        <Text style={styles.concepto} numberOfLines={1}>
          {movimiento.concepto}
        </Text>
        {detalle || movimiento.cliente ? (
          <Text style={styles.secundario} numberOfLines={1}>
            {[detalle, movimiento.cliente ? `👤 ${movimiento.cliente}` : null].filter(Boolean).join("  ·  ")}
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
    backgroundColor: COLORES.tarjeta,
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
  origenTexto: { fontSize: 12, color: COLORES.textoSuave },
  hora: { fontSize: 12, color: COLORES.textoSuave, marginLeft: "auto" },
  concepto: { fontSize: 16, fontWeight: "600", color: COLORES.texto },
  secundario: { fontSize: 13, color: COLORES.textoSuave },
  monto: { fontSize: 17, fontWeight: "800" },
});
