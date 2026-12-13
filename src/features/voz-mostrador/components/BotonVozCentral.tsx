import { Mic, Plus, Square, type LucideIcon } from "lucide-react-native";
import { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, Easing, Platform, Pressable, StyleSheet, View } from "react-native";

import type { EstadoMostrador } from "../hooks/useOrdenVoz";
import { ESTADO_VISUAL } from "./temaMostrador";

const ICONOS: Record<EstadoMostrador, LucideIcon> = {
  listo: Mic,
  escuchando: Square, // "detener"
  procesando: Mic,
  confirmando: Plus, // nueva orden
};

const TAMANO = 150;

type Props = {
  estado: EstadoMostrador;
  onPress: () => void;
};

/** Botón circular con ondas animadas que cambian según el estado. */
export function BotonVozCentral({ estado, onPress }: Props) {
  const onda = useRef(new Animated.Value(0)).current;
  const color = ESTADO_VISUAL[estado].color;
  const Icono = ICONOS[estado];
  const animado = estado === "escuchando" || estado === "procesando";

  useEffect(() => {
    if (!animado) {
      onda.stopAnimation();
      onda.setValue(0);
      return;
    }
    const bucle = Animated.loop(
      Animated.timing(onda, {
        toValue: 1,
        duration: estado === "escuchando" ? 1200 : 1800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: Platform.OS !== "web", // en web no existe el driver nativo
      }),
    );
    bucle.start();
    return () => bucle.stop();
  }, [animado, estado, onda]);

  const escala = onda.interpolate({ inputRange: [0, 1], outputRange: [1, 1.6] });
  const opacidad = onda.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] });

  return (
    <View style={styles.contenedor}>
      <Animated.View
        pointerEvents="none"
        style={[styles.onda, { backgroundColor: color, opacity: opacidad, transform: [{ scale: escala }] }]}
      />
      <Pressable
        onPress={onPress}
        disabled={estado === "procesando"}
        style={({ pressed }) => [styles.boton, { backgroundColor: color }, pressed && styles.presionado]}
        accessibilityRole="button"
        accessibilityLabel={ESTADO_VISUAL[estado].titulo}
      >
        {estado === "procesando" ? (
          <ActivityIndicator size="large" color={ESTADO_VISUAL[estado].icono} />
        ) : (
          <Icono size={56} color={ESTADO_VISUAL[estado].icono} fill={estado === "escuchando" ? ESTADO_VISUAL[estado].icono : "none"} />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { width: TAMANO * 1.7, height: TAMANO * 1.7, alignItems: "center", justifyContent: "center" },
  onda: { position: "absolute", width: TAMANO, height: TAMANO, borderRadius: TAMANO / 2 },
  boton: {
    width: TAMANO,
    height: TAMANO,
    borderRadius: TAMANO / 2,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  presionado: { transform: [{ scale: 0.96 }] },
});
