import { Stack } from 'expo-router';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

function Navigation() {
  const { session, loading } = useAuth();
  if (!isSupabaseConfigured) return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Підключення Supabase</Text>
      <Text style={{ marginTop: 12 }}>Створи .env.local за зразком .env.example та перезапусти Expo.</Text>
    </View>
  );
  if (loading) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!session}><Stack.Screen name="(auth)" /></Stack.Protected>
      <Stack.Protected guard={!!session}><Stack.Screen name="(app)" /></Stack.Protected>
    </Stack>
  );
}
export default function RootLayout() {
  return <SafeAreaProvider><AuthProvider><Navigation /></AuthProvider></SafeAreaProvider>;
}
