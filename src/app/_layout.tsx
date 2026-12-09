import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modo-mostrador"
          options={{ title: "Modo mostrador", presentation: "fullScreenModal" }}
        />
      </Stack>
    </>
  );
}
