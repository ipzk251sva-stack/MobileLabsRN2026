import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { deleteUser, EmailAuthProvider, reauthenticateWithCredential, signOut } from "firebase/auth";
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { Screen } from "../../components/Screen";
import { useAuth } from "../../context/AuthContext";
import { auth, db } from "../../lib/firebase";

type Profile = { name: string; age: string; city: string };
const emptyProfile: Profile = { name: "", age: "", city: "" };

export default function ProfileScreen() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordModal, setPasswordModal] = useState(false);
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!user) return;
    let active = true;
    const loadProfile = async () => {
      try {
        const snapshot = await getDoc(doc(db, "users", user.uid));
        if (!active) return;
        if (snapshot.exists()) {
          const data = snapshot.data();
          setProfile({ name: data.name ?? "", age: data.age == null ? "" : String(data.age), city: data.city ?? "" });
          setHasProfile(true);
        } else {
          setProfile(emptyProfile);
          setHasProfile(false);
        }
      } catch (error) {
        Alert.alert("Помилка", error instanceof Error ? error.message : "Не вдалося прочитати профіль.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadProfile();
    return () => { active = false; };
  }, [user]);

  const saveProfile = async () => {
    if (!user) return;
    const age = Number(profile.age);
    if (!profile.name.trim() || !profile.city.trim() || !Number.isInteger(age) || age < 1 || age > 120) {
      Alert.alert("Перевір дані", "Вкажи ім’я, місто та цілий вік від 1 до 120.");
      return;
    }
    setSaving(true);
    const reference = doc(db, "users", user.uid);
    try {
      const fields = { name: profile.name.trim(), age, city: profile.city.trim(), updatedAt: serverTimestamp() };
      if (hasProfile) {
        await updateDoc(reference, fields);
      } else {
        await setDoc(reference, { uid: user.uid, email: user.email ?? "", ...fields, createdAt: serverTimestamp() });
        setHasProfile(true);
      }
      Alert.alert("Збережено", "Дані профілю оновлено у Cloud Firestore.");
    } catch (error) {
      Alert.alert("Не вдалося зберегти", error instanceof Error ? error.message : "Перевір підключення до Firestore.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = () => Alert.alert("Видалити акаунт?", "Буде видалено акаунт Firebase і документ профілю.", [
    { text: "Скасувати", style: "cancel" },
    { text: "Продовжити", style: "destructive", onPress: () => { setPassword(""); setPasswordModal(true); } },
  ]);

  const removeAccount = async () => {
    if (!user?.email || !password) {
      Alert.alert("Введи пароль", "Для підтвердження введи пароль від акаунта.");
      return;
    }
    try {
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
      await deleteDoc(doc(db, "users", user.uid));
      await deleteUser(user);
      setPasswordModal(false);
    } catch (error) {
      Alert.alert("Не вдалося видалити акаунт", error instanceof Error ? error.message : "Перевір пароль і спробуй ще раз.");
    }
  };

  if (loading) return <Screen><View style={styles.loader}><ActivityIndicator size="large" color="#3157c8" /></View></Screen>;

  return <Screen>
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.kicker}>LAB 6 · FIREBASE + FIRESTORE</Text>
        <Text style={styles.title}>Мій профіль</Text>
        <View style={styles.card}>
          <Text style={styles.emailLabel}>Ви увійшли як</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.uid}>UID: {user?.uid}</Text>
        </View>
        <Text style={styles.label}>Ім’я</Text>
        <TextInput value={profile.name} onChangeText={(name) => setProfile((current) => ({ ...current, name }))} placeholder="Ваше ім’я" style={styles.input} />
        <Text style={styles.label}>Вік</Text>
        <TextInput value={profile.age} onChangeText={(age) => setProfile((current) => ({ ...current, age: age.replace(/[^0-9]/g, "") }))} placeholder="Наприклад, 20" keyboardType="number-pad" style={styles.input} />
        <Text style={styles.label}>Місто</Text>
        <TextInput value={profile.city} onChangeText={(city) => setProfile((current) => ({ ...current, city }))} placeholder="Ваше місто" style={styles.input} />
        <Pressable disabled={saving} onPress={saveProfile} style={styles.primary}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>{hasProfile ? "Оновити профіль" : "Зберегти профіль"}</Text>}
        </Pressable>
        <Pressable onPress={() => void signOut(auth)} style={styles.secondary}><Text style={styles.secondaryText}>Вийти з акаунта</Text></Pressable>
        <Pressable onPress={confirmDelete} style={styles.danger}><Text style={styles.dangerText}>Видалити акаунт</Text></Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
    <Modal visible={passwordModal} transparent animationType="fade" onRequestClose={() => setPasswordModal(false)}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>Підтверди видалення</Text>
          <Text style={styles.modalDescription}>Введи пароль, щоб повторно підтвердити особу.</Text>
          <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="Пароль" style={styles.input} />
          <View style={styles.modalActions}>
            <Pressable onPress={() => setPasswordModal(false)} style={styles.cancel}><Text>Скасувати</Text></Pressable>
            <Pressable onPress={() => void removeAccount()} style={styles.deleteButton}><Text style={styles.primaryText}>Видалити</Text></Pressable>
          </View>
        </View>
      </View>
    </Modal>
  </Screen>;
}

const styles = StyleSheet.create({
  flex: { flex: 1 }, loader: { flex: 1, alignItems: "center", justifyContent: "center" }, container: { padding: 20, paddingBottom: 36 },
  kicker: { color: "#5267a5", fontSize: 11, fontWeight: "800", letterSpacing: 1.5, marginBottom: 7 }, title: { color: "#172554", fontSize: 30, fontWeight: "800", marginBottom: 18 },
  card: { backgroundColor: "#e3ecff", borderRadius: 14, padding: 16, marginBottom: 20 }, emailLabel: { color: "#52607a", fontSize: 13 }, email: { color: "#172554", fontSize: 16, fontWeight: "800", marginTop: 3 }, uid: { color: "#64748b", fontSize: 11, marginTop: 7 },
  label: { color: "#334155", fontWeight: "700", marginBottom: 6 }, input: { backgroundColor: "#fff", borderColor: "#d5ddeb", borderWidth: 1, borderRadius: 11, padding: 13, fontSize: 16, marginBottom: 14, color: "#172554" },
  primary: { minHeight: 50, backgroundColor: "#3157c8", borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 3 }, primaryText: { color: "#fff", fontWeight: "800", fontSize: 15 },
  secondary: { minHeight: 48, borderColor: "#3157c8", borderWidth: 1, borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 11 }, secondaryText: { color: "#3157c8", fontWeight: "700" },
  danger: { minHeight: 48, borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 8 }, dangerText: { color: "#b42336", fontWeight: "700" },
  overlay: { flex: 1, backgroundColor: "#0008", justifyContent: "center", padding: 22 }, modal: { backgroundColor: "#fff", borderRadius: 16, padding: 20 }, modalTitle: { color: "#172554", fontSize: 20, fontWeight: "800" },
  modalDescription: { color: "#64748b", marginTop: 7, marginBottom: 18, lineHeight: 20 }, modalActions: { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: 12 },
  cancel: { paddingVertical: 12, paddingHorizontal: 10 }, deleteButton: { backgroundColor: "#b42336", borderRadius: 9, paddingVertical: 12, paddingHorizontal: 16 },
});
