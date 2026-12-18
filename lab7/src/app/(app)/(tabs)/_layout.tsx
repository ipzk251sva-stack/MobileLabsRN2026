import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../../context/CartContext';
export default function TabsLayout() {
  const { items } = useCart();
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#315bc7' }}>
    <Tabs.Screen name="index" options={{ title: 'Каталог', tabBarIcon: ({ focused, size }) => <Ionicons name="grid-outline" color={focused ? "#315bc7" : "#68758a"} size={size} /> }} />
    <Tabs.Screen name="cart" options={{ title: 'Кошик', tabBarBadge: items.length || undefined, tabBarIcon: ({ focused, size }) => <Ionicons name="cart-outline" color={focused ? "#315bc7" : "#68758a"} size={size} /> }} />
    <Tabs.Screen name="orders" options={{ title: 'Замовлення', tabBarIcon: ({ focused, size }) => <Ionicons name="receipt-outline" color={focused ? "#315bc7" : "#68758a"} size={size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'Профіль', tabBarIcon: ({ focused, size }) => <Ionicons name="person-outline" color={focused ? "#315bc7" : "#68758a"} size={size} /> }} />
  </Tabs>;
}
