import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ClickerProvider } from '@/components/clicker-context';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ClickerProvider>
          <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#6750A4', tabBarStyle: { height: 62, paddingBottom: 8, paddingTop: 6 } }}>
            <Tabs.Screen name="index" options={{ title: 'Головна', tabBarIcon: ({ color, size }) => <SymbolView name={{ ios: 'house.fill', android: 'home', web: 'home' }} tintColor={color} size={size} /> }} />
            <Tabs.Screen name="tasks" options={{ title: 'Завдання', tabBarIcon: ({ color, size }) => <SymbolView name={{ ios: 'checklist', android: 'checklist', web: 'checklist' }} tintColor={color} size={size} /> }} />
            <Tabs.Screen name="settings" options={{ title: 'Налаштування', tabBarIcon: ({ color, size }) => <SymbolView name={{ ios: 'gearshape.fill', android: 'settings', web: 'settings' }} tintColor={color} size={size} /> }} />
          </Tabs>
        </ClickerProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
