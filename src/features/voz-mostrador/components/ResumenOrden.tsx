import { Check, CircleX, Info, Undo2 } from "lucide-react-native";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import type { TipoOperacionVoz } from "../schemas/vozOrden.schema";
import type { OperacionEjecutada } from "../services/ejecutarOrdenVoz.service";
import { TEMA } from "./temaMostrador";

const SECCIONES: { tipo: TipoOperacionVoz; titulo: string; color: string }[] = [
  { tipo: "venta", titulo: "Ventas", color: TEMA.venta },
  { tipo: "fiado", titulo: "Fiados", color: TEMA.fiado },
  { tipo: "gasto", titulo: "Gastos", color: TEMA.gasto },
  { tipo: "abono", titulo: "Abonos", color: TEMA.abono },
];

type Props = {
  resultados: OperacionEjecutada[];
  deshaciendo: string | null;
  onDeshacer: (clave: string) => void;
};

/** Tarjetas de lo que se acaba de registrar, agrupadas por tipo, con opción de deshacer. */
export function ResumenOrden({ resultados, deshaciendo, onDeshacer }: Props) {
  return (
    <View style={styles.contenedor}>
      {SECCIONES.map(({ tipo, titulo, color }) => {
        const items = resultados.filter((r) => r.operacion.tipo === tipo);
        if (items.length === 0) return null;
        const total = items.filter((r) => r.estado === "registrada").reduce((t, r) => t + r.operacion.total, 0);

        return (
          <View key={tipo} style={[styles.seccion, { borderLeftColor: color }]}>
            <View style={styles.encabezado}>
              <Text style={[styles.titulo, { color }]}>{titulo}</Text>
              <Text style={[styles.totalSeccion, { color }]}>{formatearDinero(total)}</Text>
            </View>
            {items.map((r) => (
              <TarjetaOperacion
                key={r.clave}
                resultado={r}
                deshaciendo={deshaciendo === r.clave}
                onDeshacer={() => onDeshacer(r.clave)}
              />
            ))}
          </View>
        );
      })}
    </View>
  );
}

function TarjetaOperacion({
  resultado,
  deshaciendo,
  onDeshacer,
}: {
  resultado: OperacionEjecutada;
  deshaciendo: boolean;
  onDeshacer: () => void;
}) {
  const { operacion: op, estado } = resultado;
  const inactiva = estado !== "registrada";
  const descripcion =
    op.tipo === "abono" ? `Abono de ${op.cliente ?? ""}` : `${op.cantidad} × ${op.concepto}`;

  return (
    <View style={[styles.tarjeta, inactiva && styles.tarjetaInactiva]}>
      <View style={styles.fila}>
        <View style={styles.info}>
          <Text style={[styles.descripcion, estado === "deshecha" && styles.tachado]} numberOfLines={2}>
            {descripcion}
          </Text>
          <Text style={styles.secundario}>
            {op.tipo !== "abono" && op.cantidad !== 1 ? `${formatearDinero(op.precio_unitario)} c/u` : ""}
            {op.cliente && op.tipo !== "abono" ? `  Cliente: ${op.cliente}` : ""}
          </Text>
        </View>
        <Text style={[styles.monto, estado === "deshecha" && styles.tachado]}>{formatearDinero(op.total)}</Text>
      </View>

      {resultado.error ? (
        <View style={styles.aviso}>
          <CircleX size={16} color={TEMA.error} />
          <Text style={[styles.avisoTexto, { color: TEMA.error }]}>No se registró: {resultado.error}</Text>
        </View>
      ) : null}
      {estado === "registrada"
        ? resultado.avisos.map((aviso) => (
            <View key={aviso} style={styles.aviso}>
              <Info size={16} color={TEMA.fiado} />
              <Text style={styles.avisoTexto}>{aviso}</Text>
            </View>
          ))
        : null}

      {estado === "registrada" ? (
        <Pressable
          style={({ pressed }) => [styles.deshacer, pressed && styles.presionado]}
          onPress={onDeshacer}
          disabled={deshaciendo}
          accessibilityRole="button"
          accessibilityLabel={`Deshacer ${descripcion}`}
        >
          {deshaciendo ? (
            <ActivityIndicator size="small" color={TEMA.texto} />
          ) : (
            <>
              <Undo2 size={14} color={TEMA.texto} />
              <Text style={styles.deshacerTexto}>Deshacer</Text>
            </>
          )}
        </Pressable>
      ) : estado === "deshecha" ? (
        <View style={styles.deshechaFila}>
          <Check size={14} color={TEMA.textoSuave} />
          <Text style={styles.deshecha}>Deshecho</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 12, width: "100%" },
  seccion: { backgroundColor: TEMA.superficie, borderRadius: 16, padding: 14, gap: 10, borderLeftWidth: 4 },
  encabezado: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  titulo: { fontSize: 16, fontWeight: "800" },
  totalSeccion: { fontSize: 16, fontWeight: "800" },
  tarjeta: { backgroundColor: TEMA.superficieAlta, borderRadius: 12, padding: 12, gap: 6 },
  tarjetaInactiva: { opacity: 0.6 },
  fila: { flexDirection: "row", alignItems: "center", gap: 10 },
  info: { flex: 1, gap: 2 },
  descripcion: { color: TEMA.texto, fontSize: 16, fontWeight: "600" },
  secundario: { color: TEMA.textoSuave, fontSize: 13 },
  monto: { color: TEMA.texto, fontSize: 17, fontWeight: "800" },
  tachado: { textDecorationLine: "line-through" },
  aviso: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  avisoTexto: { flex: 1, color: TEMA.textoSuave, fontSize: 13 },
  deshacer: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: TEMA.borde,
    minWidth: 96,
    justifyContent: "center",
  },
  presionado: { opacity: 0.7 },
  deshacerTexto: { color: TEMA.texto, fontSize: 13, fontWeight: "600" },
  deshechaFila: { alignSelf: "flex-end", flexDirection: "row", alignItems: "center", gap: 4 },
  deshecha: { color: TEMA.textoSuave, fontSize: 13 },
});
