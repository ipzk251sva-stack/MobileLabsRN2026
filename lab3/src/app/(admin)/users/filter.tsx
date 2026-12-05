import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useUsers } from "../../../context/UserContext";
import type { UserStatus } from "../../../data/adminData";

const statuses: UserStatus[] = ["Активний", "Заблокований"];

export default function UserFilterScreen() {
  const { users } = useUsers();
  const { role: currentRole, status: currentStatus } = useLocalSearchParams<{ role?: string; status?: UserStatus }>();
  const [role, setRole] = useState(currentRole ?? "");
  const [status, setStatus] = useState<UserStatus | "">(currentStatus ?? "");
  const roles = [...new Set(users.map((user) => user.role))];

  function applyFilters() {
    router.navigate({ pathname: "/(admin)/users", params: { role: role || undefined, status: status || undefined } });
  }

  function resetFilters() {
    setRole("");
    setStatus("");
    router.navigate("/(admin)/users");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Фільтр користувачів</Text>
      <Text style={styles.label}>Роль</Text>
      <View style={styles.options}>
        <Option label="Усі ролі" selected={!role} onPress={() => setRole("")} />
        {roles.map((option) => <Option key={option} label={option} selected={role === option} onPress={() => setRole(option)} />)}
      </View>
      <Text style={styles.label}>Статус</Text>
      <View style={styles.options}>
        <Option label="Усі статуси" selected={!status} onPress={() => setStatus("")} />
        {statuses.map((option) => <Option key={option} label={option} selected={status === option} onPress={() => setStatus(option)} />)}
      </View>
      <Pressable accessibilityRole="button" onPress={applyFilters} style={styles.applyButton}><Text style={styles.applyText}>Застосувати</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={resetFilters} style={styles.resetButton}><Text style={styles.resetText}>Скинути фільтри</Text></Pressable>
    </ScrollView>
  );
}

function Option({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress} style={[styles.option, selected && styles.optionSelected]}>
      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 10, backgroundColor: "#f8fafc" },
  heading: { color: "#0f172a", fontSize: 21, fontWeight: "700", marginBottom: 8 },
  label: { color: "#334155", fontSize: 14, fontWeight: "600", marginTop: 4 },
  options: { gap: 7 },
  option: { minHeight: 42, justifyContent: "center", paddingHorizontal: 12, borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 9, backgroundColor: "#ffffff" },
  optionSelected: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  optionText: { color: "#334155" },
  optionTextSelected: { color: "#1d4ed8", fontWeight: "600" },
  applyButton: { minHeight: 46, justifyContent: "center", alignItems: "center", backgroundColor: "#2563eb", borderRadius: 10, marginTop: 8 },
  applyText: { color: "#ffffff", fontWeight: "700" },
  resetButton: { minHeight: 42, justifyContent: "center", alignItems: "center" },
  resetText: { color: "#475569", fontWeight: "600" },
});
