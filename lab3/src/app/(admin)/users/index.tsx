import { router, useLocalSearchParams } from "expo-router";
import type { AdminUser } from "../../../data/adminData";
import { useUsers } from "../../../context/UserContext";
import { Pressable, StyleSheet, Text, View, VirtualizedList } from "react-native";

const ITEM_HEIGHT = 132;

export default function UsersScreen() {
  const { users, toggleUserStatus } = useUsers();
  const { role, status } = useLocalSearchParams<{ role?: string; status?: string }>();
  const filteredUsers = users.filter((user) => (!role || user.role === role) && (!status || user.status === status));

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>Користувачі</Text>
        <Pressable accessibilityRole="button" onPress={() => router.push("/(admin)/users/filter")} style={styles.filterButton}>
          <Text style={styles.filterButtonText}>Фільтр</Text>
        </Pressable>
      </View>
      <VirtualizedList
        data={filteredUsers}
        getItemCount={(data) => data.length}
        getItem={(data, index) => data[index]}
        getItemLayout={(_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <UserRow user={item} onToggle={() => toggleUserStatus(item.id)} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

function UserRow({ user, onToggle }: { user: AdminUser; onToggle: () => void }) {
  const isActive = user.status === "Активний";
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
      <View style={styles.details}>
        <Text style={styles.role}>{user.role}</Text>
        <Text style={[styles.status, isActive ? styles.active : styles.blocked]}>{user.status}</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={onToggle} style={[styles.toggleButton, isActive ? styles.blockButton : styles.activateButton]}>
        <Text style={styles.toggleText}>{isActive ? "Заблокувати" : "Розблокувати"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", paddingHorizontal: 16, paddingTop: 16 },
  headingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  heading: { color: "#0f172a", fontSize: 24, fontWeight: "700" },
  filterButton: { minHeight: 42, justifyContent: "center", paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#2563eb" },
  filterButtonText: { color: "#ffffff", fontWeight: "600" },
  listContent: { paddingBottom: 20 },
  card: { height: ITEM_HEIGHT - 8, marginBottom: 8, padding: 14, borderRadius: 12, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e2e8f0", justifyContent: "center" },
  name: { color: "#0f172a", fontSize: 16, fontWeight: "700" },
  email: { color: "#64748b", fontSize: 13, marginTop: 3 },
  details: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  role: { color: "#475569", fontSize: 13 },
  status: { fontSize: 13, fontWeight: "600" },
  active: { color: "#15803d" },
  blocked: { color: "#b91c1c" },
  toggleButton: { alignSelf: "flex-start", minHeight: 34, justifyContent: "center", paddingHorizontal: 12, borderRadius: 8, marginTop: 8 },
  blockButton: { backgroundColor: "#fef2f2" },
  activateButton: { backgroundColor: "#f0fdf4" },
  toggleText: { color: "#334155", fontSize: 12, fontWeight: "600" },
});
