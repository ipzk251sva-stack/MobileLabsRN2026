import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { LogProvider } from "../context/LogContext";
import { NewsProvider } from "../context/NewsContext";
import { UserProvider } from "../context/UserContext";

export default function RootLayout() {
  return (
    <LogProvider>
      <AuthProvider>
        <NewsProvider>
          <UserProvider>
            <Stack screenOptions={{ headerShown: false }} />
          </UserProvider>
        </NewsProvider>
      </AuthProvider>
    </LogProvider>
  );
}
