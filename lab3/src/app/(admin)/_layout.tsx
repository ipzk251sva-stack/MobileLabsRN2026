import { Redirect } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { useAuth } from "../../context/AuthContext";
import { AdminDrawerContent } from "../../components/AdminDrawerContent";

export default function AdminLayout() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect href="/login" />;
  return (
    <Drawer drawerContent={(props) => <AdminDrawerContent {...props} />}>
      <Drawer.Screen name="index" options={{ title: "Дашборд" }} />
      <Drawer.Screen name="news" options={{ title: "Новини" }} />
      <Drawer.Screen name="users" options={{ title: "Користувачі" }} />
      <Drawer.Screen name="logs" options={{ title: "Системні логи" }} />
    </Drawer>
  );
}
