import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { nuevoMovimientoSchema, type TipoMovimiento } from "@/features/caja/schemas/movimiento.schema";

type MovimientoLocal = {
  id: string;
  tipo: TipoMovimiento;
  monto: number;
  descripcion: string;
};

/**
 * Placeholder de Caja: registra movimientos solo en memoria (useState)
 * y los valida con el mismo schema que usará el service de Supabase.
 */
export default function CajaScreen() {
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [movimientos, setMovimientos] = useState<MovimientoLocal[]>([]);

  const saldo = movimientos.reduce((total, m) => (m.tipo === "ingreso" ? total + m.monto : total - m.monto), 0);

  const registrar = (tipo: TipoMovimiento) => {
    const resultado = nuevoMovimientoSchema.safeParse({
      tipo,
      monto: Number(monto.replace(",", ".")),
      descripcion: descripcion || undefined,
    });
    if (!resultado.success) {
      setError(resultado.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    const { data } = resultado;
    setMovimientos((prev) => [
      { id: String(Date.now()), tipo: data.tipo, monto: data.monto, descripcion: data.descripcion ?? "" },
      ...prev,
    ]);
    setMonto("");
    setDescripcion("");
    setError(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.etiqueta}>Saldo del día</Text>
      <Text style={[styles.saldo, saldo < 0 && styles.negativo]}>${saldo.toFixed(2)}</Text>

      <TextInput
        style={styles.input}
        placeholder="Monto (ej. 2.50)"
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />
      <TextInput
        style={styles.input}
        placeholder="Descripción (opcional)"
        value={descripcion}
        onChangeText={setDescripcion}
      />
      {error && <Text style={styles.error}>{error}</Text>}

      <View style={styles.fila}>
        <Pressable style={[styles.boton, styles.ingreso]} onPress={() => registrar("ingreso")}>
          <Text style={styles.botonTexto}>+ Ingreso</Text>
        </Pressable>
        <Pressable style={[styles.boton, styles.egreso]} onPress={() => registrar("egreso")}>
          <Text style={styles.botonTexto}>− Egreso</Text>
        </Pressable>
      </View>

      <FlatList
        style={styles.lista}
        data={movimientos}
        keyExtractor={(m) => m.id}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay movimientos.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.descripcion || (item.tipo === "ingreso" ? "Venta" : "Gasto")}</Text>
            <Text style={item.tipo === "egreso" ? styles.negativo : undefined}>
              {item.tipo === "ingreso" ? "+" : "−"}${item.monto.toFixed(2)}
            </Text>
          </View>
        )}
      />

      <Pressable style={[styles.boton, styles.mostrador]} onPress={() => router.push("/modo-mostrador")}>
        <Text style={styles.botonTexto}>🎙️ Abrir modo mostrador</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  etiqueta: { fontSize: 14, opacity: 0.6, textAlign: "center" },
  saldo: { fontSize: 36, fontWeight: "700", textAlign: "center", marginBottom: 8 },
  negativo: { color: "#D93025" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, fontSize: 16 },
  error: { color: "#D93025" },
  fila: { flexDirection: "row", gap: 10 },
  boton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  ingreso: { backgroundColor: "#1E8E3E" },
  egreso: { backgroundColor: "#D93025" },
  mostrador: { flex: 0, backgroundColor: "#208AEF" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  lista: { flex: 1 },
  vacio: { textAlign: "center", opacity: 0.5, marginTop: 20 },
  item: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
});
