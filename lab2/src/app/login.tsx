import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { isAuthenticated, login } = useAuth();

  if (isAuthenticated) {
    return <View style={styles.container}><Text style={styles.message}>Відкриваємо стрічку новин…</Text></View>;
  }

  const handleLogin = () => {
    login();
    router.replace("/(drawer)/(news)");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Вхід</Text>
        <Text style={styles.message}>Увійдіть, щоб переглядати стрічку новин.</Text>
        <Pressable accessibilityRole="button" onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>Увійти</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f3f5f8" },
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  title: { color: "#172033", fontSize: 28, fontWeight: "700", marginBottom: 10 },
  message: { color: "#536078", fontSize: 16, textAlign: "center", marginBottom: 24 },
  button: { minHeight: 48, paddingHorizontal: 28, alignItems: "center", justifyContent: "center", borderRadius: 10, backgroundColor: "#2563eb" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
