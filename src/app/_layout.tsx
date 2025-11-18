import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" translucent={true} />
      <Stack
        screenOptions={{
          headerTitleAlign: "center",
          headerTintColor: "white",
          headerStyle: { backgroundColor: "black" },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Project Board" }} />
        <Stack.Screen name="[id]" options={{ title: "Task Details" }} />
      </Stack>
    </SafeAreaProvider>
  );
}
