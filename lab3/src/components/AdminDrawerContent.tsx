import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  { label: "Дашборд", route: "/(admin)" as const },
  { label: "Новини", route: "/(admin)/news" as const },
  { label: "Користувачі", route: "/(admin)/users" as const },
  { label: "Системні логи", route: "/(admin)/logs" as const },
];

export function AdminDrawerContent() {
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.profile}>
          <View style={styles.avatar}><Text style={styles.initial}>A</Text></View>
          <Text style={styles.name}>Адміністратор</Text>
          <Text style={styles.email}>admin@news.local</Text>
        </View>
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <Pressable
              key={item.route}
              accessibilityRole="button"
              onPress={() => router.navigate(item.route)}
              style={styles.menuItem}
            >
              <Text style={styles.menuText}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      <Pressable accessibilityRole="button" onPress={handleLogout} style={styles.logout}>
        <Text style={styles.logoutText}>Вийти</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1 },
  profile: { paddingHorizontal: 20, paddingVertical: 28, backgroundColor: "#f1f5f9", marginBottom: 8 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#2563eb", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  initial: { color: "#ffffff", fontSize: 24, fontWeight: "700" },
  name: { fontSize: 16, fontWeight: "700", color: "#0f172a" },
  email: { marginTop: 4, fontSize: 13, color: "#64748b" },
  menu: { paddingHorizontal: 8 },
  menuItem: { minHeight: 48, justifyContent: "center", paddingHorizontal: 16, borderRadius: 8 },
  menuText: { color: "#0f172a", fontSize: 15 },
  logout: { paddingHorizontal: 20, paddingVertical: 18, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#cbd5e1" },
  logoutText: { color: "#b91c1c", fontSize: 15, fontWeight: "600" },
});
