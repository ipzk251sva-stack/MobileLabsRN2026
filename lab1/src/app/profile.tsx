import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function Profile() {
  const [fullName, setFullName] = useState("Іван Петренко");
  const [email, setEmail] = useState("student@example.com");
  const [group, setGroup] = useState("ІПЗ-23-1");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.cover}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={42} color="#234f9b" />
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.cancelButton} accessibilityRole="button">
          <Text style={styles.cancelText}>Скасувати</Text>
        </Pressable>
        <Pressable style={styles.saveButton} accessibilityRole="button">
          <Ionicons name="checkmark" size={18} color="#ffffff" />
          <Text style={styles.saveText}>Зберегти</Text>
        </Pressable>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>ПІБ</Text>
        <TextInput
          value={fullName}
          onChangeText={setFullName}
          placeholder="Введіть ПІБ"
          placeholderTextColor="#8190a5"
          style={styles.input}
        />

        <Text style={styles.sectionTitle}>Контакти</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Введіть email"
          placeholderTextColor="#8190a5"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <Text style={styles.label}>Група</Text>
        <TextInput
          value={group}
          onChangeText={setGroup}
          placeholder="Введіть групу"
          placeholderTextColor="#8190a5"
          style={styles.input}
        />

        <Text style={styles.sectionTitle}>Налаштування</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons name="notifications-outline" size={21} color="#234f9b" />
            <Text style={styles.settingText}>Сповіщення</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: "#cbd5e1", true: "#9bb8e8" }}
            thumbColor={notificationsEnabled ? "#234f9b" : "#f4f7fb"}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f4f7fb",
  },
  container: {
    flexGrow: 1,
    paddingBottom: 28,
  },
  cover: {
    height: 170,
    backgroundColor: "#234f9b",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#ffffff",
    borderWidth: 4,
    borderColor: "#f4f7fb",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: -34,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 18,
  },
  cancelButton: {
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d5deea",
    backgroundColor: "#ffffff",
  },
  cancelText: {
    color: "#526174",
    fontSize: 14,
    fontWeight: "600",
  },
  saveButton: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: "#234f9b",
  },
  saveText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  form: {
    paddingHorizontal: 20,
  },
  label: {
    color: "#526174",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 7,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#d5deea",
    borderRadius: 11,
    backgroundColor: "#ffffff",
    color: "#202b3c",
    fontSize: 15,
    paddingHorizontal: 13,
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#202b3c",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 7,
    marginBottom: 16,
  },
  settingRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#d5deea",
    borderRadius: 11,
    backgroundColor: "#ffffff",
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  settingText: {
    color: "#202b3c",
    fontSize: 15,
    fontWeight: "500",
  },
});
