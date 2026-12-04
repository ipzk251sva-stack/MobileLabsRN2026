import { Redirect, router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function DrawerLayout() {
  const { isAuthenticated, logout } = useAuth();

  if (isAuthenticated === false) {
    return <Redirect href="/login" />;
  }

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <Drawer>
      <Drawer.Screen
        name="(news)"
        options={{
          title: "Новини",
          headerRight: () => (
            <Pressable onPress={handleLogout} accessibilityRole="button" style={{ paddingHorizontal: 16 }}>
              <Text>Вийти</Text>
            </Pressable>
          ),
        }}
      />
      <Drawer.Screen name="faq" options={{ title: "FAQ" }} />
    </Drawer>
  );
}
