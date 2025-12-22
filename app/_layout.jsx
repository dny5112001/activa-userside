import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function RootLayout() {
  return (
    <SafeAreaView className="flex-1 bg-blue-200">
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "#bfdbfe",
            paddingHorizontal: 16,
            paddingVertical: 16,
          },
        }}
        initialRouteName="index"
      >
        <Stack.Screen name="index" options={{ title: "landing" }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: "Login" }} />
        <Stack.Screen name="signup" options={{ title: "Signup" }} />
        <Stack.Screen name="verifyEmail" options={{ title: "Verify Email" }} />
        <Stack.Screen
          name="passwordForget"
          options={{ title: "Password Forget" }}
        />
        <Stack.Screen
          name="changePassword"
          options={{ title: "Change Password" }}
        />
        <Stack.Screen
          name="notifications"
          options={{ title: "Notifications" }}
        />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
        <Stack.Screen
          name="passwordUpdated"
          options={{ title: "Password Updated" }}
        />
        <Stack.Screen name="about" options={{ title: "About" }} />
      </Stack>
    </SafeAreaView>
  );
}
