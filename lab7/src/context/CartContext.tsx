import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import type { CartItem, Product } from '../lib/supabase';

type Cart = {
  items: CartItem[];
  total: number;
  add: (product: Product, quantity?: number) => void;
  change: (id: number, quantity: number) => void;
  clear: () => void;
};
const CartContext = createContext<Cart | undefined>(undefined);

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>([]);
  const add = (product: Product, quantity = 1) => {
    if (!product.in_stock) return;
    setItems(current => {
      const existing = current.find(item => item.product.id === product.id);
      return existing
        ? current.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { product, quantity }];
    });
  };
  const change = (id: number, quantity: number) => setItems(current =>
    quantity <= 0 ? current.filter(item => item.product.id !== id)
      : current.map(item => item.product.id === id ? { ...item, quantity } : item));
  const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
  return <CartContext.Provider value={{ items, total, add, change, clear: () => setItems([]) }}>{children}</CartContext.Provider>;
}
export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('CartProvider is missing');
  return cart;
}
