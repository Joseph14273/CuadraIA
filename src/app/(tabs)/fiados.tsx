import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { nuevoFiadoSchema, type EstadoFiado } from "@/features/fiados/schemas/fiado.schema";

type FiadoLocal = {
  id: string;
  cliente_nombre: string;
  monto: number;
  estado: EstadoFiado;
};

/**
 * Placeholder de Fiados: registra deudas solo en memoria (useState)
 * y las valida con el mismo schema que usará el service de Supabase.
 */
export default function FiadosScreen() {
  const [cliente, setCliente] = useState("");
  const [monto, setMonto] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fiados, setFiados] = useState<FiadoLocal[]>([]);

  const totalPendiente = fiados.filter((f) => f.estado !== "pagado").reduce((total, f) => total + f.monto, 0);

  const registrar = () => {
    const resultado = nuevoFiadoSchema.safeParse({
      cliente_nombre: cliente,
      monto: Number(monto.replace(",", ".")),
    });
    if (!resultado.success) {
      setError(resultado.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    const { data } = resultado;
    setFiados((prev) => [
      { id: String(Date.now()), cliente_nombre: data.cliente_nombre, monto: data.monto, estado: "pendiente" },
      ...prev,
    ]);
    setCliente("");
    setMonto("");
    setError(null);
  };

  const marcarPagado = (id: string) => {
    setFiados((prev) => prev.map((f) => (f.id === id ? { ...f, estado: "pagado" } : f)));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.etiqueta}>Te deben</Text>
      <Text style={styles.total}>${totalPendiente.toFixed(2)}</Text>

      <TextInput style={styles.input} placeholder="Cliente (ej. Doña Rosa)" value={cliente} onChangeText={setCliente} />
      <TextInput
        style={styles.input}
        placeholder="Monto"
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.boton} onPress={registrar}>
        <Text style={styles.botonTexto}>Registrar fiado</Text>
      </Pressable>

      <FlatList
        data={fiados}
        keyExtractor={(f) => f.id}
        ListEmptyComponent={<Text style={styles.vacio}>Nadie te debe por ahora.</Text>}
        renderItem={({ item }) => {
          const pagado = item.estado === "pagado";
          return (
            <View style={styles.item}>
              <View style={styles.flex}>
                <Text style={[styles.nombre, pagado && styles.pagado]}>{item.cliente_nombre}</Text>
                <Text style={styles.detalle}>${item.monto.toFixed(2)}</Text>
              </View>
              {pagado ? (
                <Text style={styles.detalle}>Pagado ✓</Text>
              ) : (
                <Pressable style={styles.pagarBoton} onPress={() => marcarPagado(item.id)}>
                  <Text style={styles.pagarTexto}>Marcar pagado</Text>
                </Pressable>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  etiqueta: { fontSize: 14, opacity: 0.6, textAlign: "center" },
  total: { fontSize: 36, fontWeight: "700", textAlign: "center", marginBottom: 8 },
  flex: { flex: 1 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, fontSize: 16 },
  error: { color: "#D93025" },
  boton: { backgroundColor: "#208AEF", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  vacio: { textAlign: "center", opacity: 0.5, marginTop: 20 },
  item: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  nombre: { fontSize: 16, fontWeight: "600" },
  pagado: { textDecorationLine: "line-through", opacity: 0.5 },
  detalle: { opacity: 0.6 },
  pagarBoton: { backgroundColor: "#1E8E3E", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  pagarTexto: { color: "#fff", fontWeight: "600" },
});
