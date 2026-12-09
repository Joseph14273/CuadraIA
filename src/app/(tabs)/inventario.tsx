import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { nuevoProductoSchema } from "@/features/inventario/schemas/producto.schema";

type ProductoLocal = {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
};

/**
 * Placeholder de Inventario: agrega productos solo en memoria (useState)
 * y los valida con el mismo schema que usará el service de Supabase.
 */
export default function InventarioScreen() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [productos, setProductos] = useState<ProductoLocal[]>([]);

  const agregar = () => {
    const resultado = nuevoProductoSchema.safeParse({
      nombre,
      precio: Number(precio.replace(",", ".")),
      stock: stock === "" ? undefined : Number(stock),
    });
    if (!resultado.success) {
      setError(resultado.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    const { data } = resultado;
    setProductos((prev) => [...prev, { id: String(Date.now()), nombre: data.nombre, precio: data.precio, stock: data.stock }]);
    setNombre("");
    setPrecio("");
    setStock("");
    setError(null);
  };

  const cambiarStock = (id: string, delta: number) => {
    setProductos((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)));
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Nombre (ej. Cola 500 ml)" value={nombre} onChangeText={setNombre} />
      <View style={styles.fila}>
        <TextInput
          style={[styles.input, styles.flex]}
          placeholder="Precio"
          keyboardType="decimal-pad"
          value={precio}
          onChangeText={setPrecio}
        />
        <TextInput
          style={[styles.input, styles.flex]}
          placeholder="Stock"
          keyboardType="number-pad"
          value={stock}
          onChangeText={setStock}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.boton} onPress={agregar}>
        <Text style={styles.botonTexto}>Agregar producto</Text>
      </Pressable>

      <FlatList
        data={productos}
        keyExtractor={(p) => p.id}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay productos.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.flex}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.detalle}>${item.precio.toFixed(2)}</Text>
            </View>
            <Pressable style={styles.stockBoton} onPress={() => cambiarStock(item.id, -1)}>
              <Text style={styles.stockTexto}>−</Text>
            </Pressable>
            <Text style={styles.stock}>{item.stock}</Text>
            <Pressable style={styles.stockBoton} onPress={() => cambiarStock(item.id, 1)}>
              <Text style={styles.stockTexto}>+</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  fila: { flexDirection: "row", gap: 10 },
  flex: { flex: 1 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, fontSize: 16 },
  error: { color: "#D93025" },
  boton: { backgroundColor: "#208AEF", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  vacio: { textAlign: "center", opacity: 0.5, marginTop: 20 },
  item: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  nombre: { fontSize: 16, fontWeight: "600" },
  detalle: { opacity: 0.6 },
  stockBoton: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#eee", alignItems: "center", justifyContent: "center" },
  stockTexto: { fontSize: 20, fontWeight: "600" },
  stock: { minWidth: 28, textAlign: "center", fontSize: 16 },
});
