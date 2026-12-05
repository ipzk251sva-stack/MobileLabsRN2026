import { Link } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { sendPasswordResetEmail } from "firebase/auth";
import { Screen } from "../../components/Screen";
import { auth } from "../../lib/firebase";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const sendReset = async () => {
    if (!email.trim()) return Alert.alert("Введи email", "На нього надійде лист для скидання пароля.");
    setBusy(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      Alert.alert("Лист надіслано", "Перевір пошту та папку «Спам».");
    } catch (error) {
      Alert.alert("Не вдалося надіслати лист", error instanceof Error ? error.message : "Перевір адресу email.");
    } finally {
      setBusy(false);
    }
  };

  return <Screen><View style={styles.container}>
    <Text style={styles.title}>Відновлення пароля</Text>
    <Text style={styles.subtitle}>Введи email акаунта — Firebase надішле інструкції для скидання пароля.</Text>
    <Text style={styles.label}>Email</Text>
    <TextInput autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} placeholder="name@example.com" style={styles.input} />
    <Pressable disabled={busy} onPress={sendReset} style={styles.button}><Text style={styles.buttonText}>{busy ? "Надсилаємо…" : "Надіслати лист"}</Text></Pressable>
    <Link href="/(auth)/login" style={styles.link}>Повернутися до входу</Link>
  </View></Screen>;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 }, title: { color: "#172554", fontSize: 28, fontWeight: "800" },
  subtitle: { color: "#64748b", fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 25 }, label: { color: "#334155", fontWeight: "700", marginBottom: 7 },
  input: { backgroundColor: "#fff", borderColor: "#d5ddeb", borderWidth: 1, borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 17 },
  button: { minHeight: 50, backgroundColor: "#3157c8", borderRadius: 12, alignItems: "center", justifyContent: "center" }, buttonText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  link: { color: "#3157c8", fontWeight: "700", textAlign: "center", marginTop: 18 },
});
