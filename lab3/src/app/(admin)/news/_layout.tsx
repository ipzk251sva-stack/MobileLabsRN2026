import { Stack } from "expo-router";

export default function NewsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[id]" options={{ headerShown: false }} />
      <Stack.Screen name="form" options={{ presentation: "modal", headerShown: true, title: "Новина" }} />
      <Stack.Screen
        name="filter"
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: [0.5, 1],
          sheetGrabberVisible: true,
          headerShown: true,
          title: "Фільтр новин",
        }}
      />
    </Stack>
  );
}
