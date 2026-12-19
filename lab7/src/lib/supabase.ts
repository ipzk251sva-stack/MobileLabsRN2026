import 'expo-sqlite/localStorage/install';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const isSupabaseConfigured = Boolean(url && key);

export const supabase = createClient(
  url || 'https://example.supabase.co',
  key || 'missing-publishable-key',
  { auth: { storage: localStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false } },
);

if (Platform.OS !== 'web' && isSupabaseConfigured) {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  in_stock: boolean;
  created_at: string;
};
export type CartItem = { product: Product; quantity: number };
export type OrderItem = { product_id: number; title: string; price: number; quantity: number };
export type Order = {
  id: string;
  user_id: string;
  items: OrderItem[];
  total: number;
  phone: string;
  address: string;
  status: string;
  created_at: string;
};
export const categories = ['Техніка', 'Дім', 'Книги', 'Аксесуари'];
export const money = (value: number) => Number(value).toLocaleString('uk-UA', { maximumFractionDigits: 2 }) + ' ₴';
export const errorMessage = (error: unknown) =>
  error && typeof error === 'object' && 'message' in error ? String(error.message) : 'Сталася помилка. Спробуй ще раз.';
