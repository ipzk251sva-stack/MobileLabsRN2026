import { useEffect, useState } from 'react';
import { Alert, Image, Text } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Busy, Button, Heading, Notice, Page, styles } from '../../../components/UI';
import { useCart } from '../../../context/CartContext';
import { errorMessage, money, supabase, type Product } from '../../../lib/supabase';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  useEffect(() => {
    let active = true;
    const load = async () => {
      const { data, error } = await supabase.from('products').select('*').eq('id', Number(id)).single();
      if (!active) return;
      if (error) setMessage(errorMessage(error)); else setProduct(data as Product);
      setLoading(false);
    };
    void load();
    return () => { active = false; };
  }, [id]);
  return <Page>
    <Button secondary title="Назад" onPress={() => router.back()} />
    {loading ? <Busy /> : product ? <>
      <Image source={{ uri: product.image_url }} style={{ width: '100%', height: 240, borderRadius: 16, backgroundColor: '#dce4f1' }} />
      <Heading title={product.title} subtitle={product.category} />
      <Text style={styles.label}>{money(product.price)}</Text>
      <Text style={styles.muted}>{product.description}</Text>
      <Text style={styles.label}>Кількість: {quantity}</Text>
      <Button secondary title="−" disabled={quantity <= 1} onPress={() => setQuantity(q => Math.max(1, q - 1))} />
      <Button secondary title="+" disabled={quantity >= 99} onPress={() => setQuantity(q => Math.min(99, q + 1))} />
      <Button title="Додати в кошик" disabled={!product.in_stock} onPress={() => {
        add(product, quantity); Alert.alert('Кошик', 'Товар додано в кошик.');
      }} />
      {!product.in_stock && <Text style={styles.muted}>Немає в наявності</Text>}
    </> : <Notice message={message || 'Товар не знайдено.'} />}
  </Page>;
}
