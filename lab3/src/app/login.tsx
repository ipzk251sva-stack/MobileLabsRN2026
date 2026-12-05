import { useAuth } from "../context/AuthContext";
import { router } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

export default function Login() {
  const { login } = useAuth();

  function handleLogin() {
    login();
    router.replace("/(admin)");
  }

  return (
    <View style={styles.container}>
      <Button title="Увійти" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
