import { useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Field, Heading, Notice, Page, styles } from '../../../components/UI';
import { useCart } from '../../../context/CartContext';
import { errorMessage, money, supabase } from '../../../lib/supabase';

export default function CartScreen() {
  const { items, total, change, clear } = useCart();
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const checkout = async () => {
    if (!items.length || !phone.trim() || !address.trim()) {
      setMessage('Вкажи телефон і адресу доставки.'); return;
    }
    setBusy(true); setMessage('');
    try {
      const snapshot = items.map(({ product, quantity }) => ({
        product_id: product.id, title: product.title, price: Number(product.price), quantity,
      }));
      const { error } = await supabase.from('orders').insert({
        items: snapshot, total: Math.round(total * 100) / 100, phone: phone.trim(), address: address.trim(),
      });
      if (error) throw error;
      clear(); setPhone(''); setAddress('');
      Alert.alert('Замовлення створено', 'Переглянь його у вкладці «Замовлення».');
      router.navigate('/(app)/(tabs)/orders');
    } catch (error) { setMessage(errorMessage(error)); }
    finally { setBusy(false); }
  };
  return <Page>
    <Heading title="Кошик" />
    {!items.length ? <Text style={styles.muted}>Кошик порожній.</Text> : <>
      {items.map(({ product, quantity }) => <View key={product.id} style={styles.card}>
        <View style={styles.row}>
          <Image source={{ uri: product.image_url }} style={{ width: 64, height: 64, borderRadius: 8 }} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.cardTitle}>{product.title}</Text>
            <Text style={styles.muted}>{money(product.price)} × {quantity}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={{ flex: 1 }}><Button secondary title="−" onPress={() => change(product.id, quantity - 1)} /></View>
          <View style={{ flex: 1 }}><Button secondary title="+" onPress={() => change(product.id, Math.min(99, quantity + 1))} /></View>
          <View style={{ flex: 2 }}><Button secondary title="Видалити" onPress={() => change(product.id, 0)} /></View>
        </View>
      </View>)}
      <Text style={styles.cardTitle}>Разом: {money(total)}</Text>
      <Field label="Телефон" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="+380…" />
      <Field label="Адреса доставки" value={address} onChangeText={setAddress} placeholder="Місто, вулиця, будинок" />
      <Notice message={message} />
      <Button title="Оформити замовлення" disabled={busy} onPress={() => void checkout()} />
    </>}
  </Page>;
}
