import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";

type NombreIcono = ComponentProps<typeof Ionicons>["name"];

/**
 * Ícono de pestaña. React Navigation tipa `color` como ColorValue (texto, número o null),
 * pero Ionicons solo acepta texto. En la barra siempre llega texto ("#208AEF"), así que
 * se pasa solo si es texto; si no, el ícono usa su color por defecto.
 */
function IconoTab({ name, color, size }: { name: NombreIcono; color: unknown; size: number }) {
  return <Ionicons name={name} size={size} color={typeof color === "string" ? color : undefined} />;
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#208AEF" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Caja",
          headerShown: false, // el dashboard tiene su propio encabezado
          tabBarIcon: ({ color, size }) => <IconoTab name="cash-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="inventario"
        options={{
          title: "Inventario",
          headerShown: false, // la pantalla trae su propio título
          tabBarIcon: ({ color, size }) => <IconoTab name="cube-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="fiados"
        options={{
          title: "Fiados",
          headerShown: false, // la pantalla trae su propio título
          tabBarIcon: ({ color, size }) => <IconoTab name="people-outline" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
