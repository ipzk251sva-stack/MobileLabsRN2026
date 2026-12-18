import { Stack } from 'expo-router';
import { CartProvider } from '../../context/CartContext';
export default function AppLayout() {
  return <CartProvider><Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="(tabs)" />
    <Stack.Screen name="product/[id]" />
  </Stack></CartProvider>;
}
