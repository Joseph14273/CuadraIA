import { Tabs } from "expo-router";
import { Banknote, Package, Users, type LucideIcon } from "lucide-react-native";

import { colors } from "@/shared/theme/colors";

/**
 * Ícono de pestaña (lucide). React Navigation tipa `color` como ColorValue (texto, número o null),
 * pero lucide solo acepta texto. En la barra siempre llega texto (los colores del tema), así que
 * se pasa solo si es texto; si no, el ícono usa su color por defecto.
 */
function IconoTab({ Icono, color, size }: { Icono: LucideIcon; color: unknown; size: number }) {
  return <Icono size={size} color={typeof color === "string" ? color : undefined} />;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.espresso,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.divider },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Caja",
          headerShown: false, // el dashboard tiene su propio encabezado
          tabBarIcon: ({ color, size }) => <IconoTab Icono={Banknote} color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="inventario"
        options={{
          title: "Inventario",
          headerShown: false, // la pantalla trae su propio título
          tabBarIcon: ({ color, size }) => <IconoTab Icono={Package} color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="fiados"
        options={{
          title: "Fiados",
          headerShown: false, // la pantalla trae su propio título
          tabBarIcon: ({ color, size }) => <IconoTab Icono={Users} color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
