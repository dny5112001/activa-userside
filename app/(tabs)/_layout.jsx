import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="tab2" options={{ title: "Tab 2" }} />
      <Tabs.Screen name="tab3" options={{ title: "Tab 3" }} />
    </Tabs>
  );
}
