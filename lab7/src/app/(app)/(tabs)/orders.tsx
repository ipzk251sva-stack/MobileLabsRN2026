import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Busy, Button, Heading, Notice, Page, styles } from '../../../components/UI';
import { errorMessage, money, supabase, type Order } from '../../../lib/supabase';

const statuses: Record<string, string> = {
  new: 'Нове', confirmed: 'Підтверджено', shipped: 'Відправлено', done: 'Виконано', cancelled: 'Скасовано',
};
export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const load = useCallback(async () => {
    setLoading(true); setMessage('');
    try {
      const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setOrders((data ?? []) as Order[]);
    } catch (error) { setMessage(errorMessage(error)); }
    finally { setLoading(false); }
  }, []);
  useFocusEffect(useCallback(() => { void load(); }, [load]));
  return <Page>
    <Heading title="Замовлення" subtitle="Історія ваших замовлень" />
    <Button secondary title="Оновити" onPress={() => void load()} />
    <Notice message={message} />
    {loading && <Busy />}
    {!loading && !orders.length && <Text style={styles.muted}>Замовлень поки немає.</Text>}
    {orders.map(order => <View key={order.id} style={styles.card}>
      <Text style={styles.cardTitle}>Замовлення від {new Date(order.created_at).toLocaleDateString('uk-UA')}</Text>
      <Text style={styles.label}>Статус: {statuses[order.status] ?? order.status}</Text>
      {order.items.map((item, index) => <Text key={index} style={styles.muted}>{item.title} × {item.quantity} · {money(item.price * item.quantity)}</Text>)}
      <Text style={styles.label}>Разом: {money(order.total)}</Text>
    </View>)}
  </Page>;
}
