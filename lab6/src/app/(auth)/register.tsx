import { Link } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Screen } from "../../components/Screen";
import { auth } from "../../lib/firebase";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const register = async () => {
    if (!email.trim() || !password) return Alert.alert("Заповни поля", "Введи email і пароль.");
    if (password.length < 6) return Alert.alert("Короткий пароль", "Пароль має містити щонайменше 6 символів.");
    setBusy(true);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      Alert.alert("Не вдалося зареєструватися", error instanceof Error ? error.message : "Спробуй інший email.");
    } finally {
      setBusy(false);
    }
  };

  return <Screen><View style={styles.container}>
    <Text style={styles.kicker}>LAB 6 · FIREBASE</Text>
    <Text style={styles.title}>Реєстрація</Text>
    <Text style={styles.subtitle}>Створи акаунт за допомогою email і пароля.</Text>
    <Text style={styles.label}>Email</Text>
    <TextInput autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} placeholder="name@example.com" style={styles.input} />
    <Text style={styles.label}>Пароль</Text>
    <TextInput value={password} onChangeText={setPassword} placeholder="Щонайменше 6 символів" secureTextEntry style={styles.input} />
    <Pressable disabled={busy} onPress={register} style={styles.button}>{busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Створити акаунт</Text>}</Pressable>
    <View style={styles.footer}><Text style={styles.footerText}>Вже є акаунт? </Text><Link href="/(auth)/login" style={styles.link}>Увійти</Link></View>
  </View></Screen>;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 }, kicker: { color: "#5267a5", fontSize: 12, fontWeight: "800", letterSpacing: 2, marginBottom: 8 },
  title: { color: "#172554", fontSize: 32, fontWeight: "800" }, subtitle: { color: "#64748b", fontSize: 15, marginTop: 6, marginBottom: 28 },
  label: { color: "#334155", fontWeight: "700", marginBottom: 7 }, input: { backgroundColor: "#fff", borderColor: "#d5ddeb", borderWidth: 1, borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 17 },
  button: { minHeight: 50, backgroundColor: "#3157c8", borderRadius: 12, alignItems: "center", justifyContent: "center", marginTop: 4 }, buttonText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 18 }, footerText: { color: "#64748b" }, link: { color: "#3157c8", fontWeight: "700" },
});
