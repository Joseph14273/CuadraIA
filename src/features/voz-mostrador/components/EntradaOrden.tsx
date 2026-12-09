import { zodResolver } from "@hookform/resolvers/zod";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { ordenTextoSchema, type OrdenTexto } from "../schemas/ordenTexto.schema";
import { TEMA } from "./temaMostrador";

export const EJEMPLOS_ORDEN = [
  "Vendí 3 empanadas a $1.25 y fié 2 jugos a Carlos",
  "Vendí 2 colas y pagué 5 de aceite",
  "Carlos me abonó 4 dólares",
  "Le fié 1 pan y 1 leche a Doña Rosa",
];

type Props = {
  deshabilitado: boolean;
  onEnviar: (texto: string) => void;
};

/**
 * Plan B siempre visible: escribir la orden o tocar un ejemplo.
 * Funciona en Expo Go, sin micrófono y con ruido en el aula.
 */
export function EntradaOrden({ deshabilitado, onEnviar }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OrdenTexto>({
    resolver: zodResolver(ordenTextoSchema),
    defaultValues: { texto: "" },
  });

  const enviar = handleSubmit(({ texto }) => {
    onEnviar(texto);
    reset();
  });

  return (
    <View style={styles.contenedor}>
      <View style={styles.fila}>
        <Controller
          control={control}
          name="texto"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="O escribe la orden aquí…"
              placeholderTextColor={TEMA.textoSuave}
              editable={!deshabilitado}
              returnKeyType="send"
              onSubmitEditing={() => void enviar()}
              multiline={false}
            />
          )}
        />
        <Pressable
          style={({ pressed }) => [styles.enviar, (pressed || deshabilitado) && styles.atenuado]}
          onPress={() => void enviar()}
          disabled={deshabilitado}
          accessibilityRole="button"
          accessibilityLabel="Enviar orden escrita"
        >
          <Ionicons name="send" size={20} color="#fff" />
        </Pressable>
      </View>
      {errors.texto ? <Text style={styles.error}>{errors.texto.message}</Text> : null}

      <Text style={styles.etiqueta}>Ejemplos rápidos (1 toque)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ejemplos}>
        {EJEMPLOS_ORDEN.map((ejemplo) => (
          <Pressable
            key={ejemplo}
            style={({ pressed }) => [styles.chip, (pressed || deshabilitado) && styles.atenuado]}
            onPress={() => onEnviar(ejemplo)}
            disabled={deshabilitado}
            accessibilityRole="button"
          >
            <Text style={styles.chipTexto}>{ejemplo}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 8, width: "100%" },
  fila: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1,
    backgroundColor: TEMA.superficie,
    borderColor: TEMA.borde,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: TEMA.texto,
    fontSize: 16,
  },
  enviar: { width: 50, borderRadius: 14, backgroundColor: "#208AEF", alignItems: "center", justifyContent: "center" },
  atenuado: { opacity: 0.5 },
  error: { color: TEMA.error, fontSize: 13 },
  etiqueta: { color: TEMA.textoSuave, fontSize: 13, marginTop: 4 },
  ejemplos: { gap: 8, paddingRight: 8 },
  chip: {
    backgroundColor: TEMA.superficieAlta,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: TEMA.borde,
  },
  chipTexto: { color: TEMA.texto, fontSize: 14 },
});
