import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Busy, Button, Heading, Notice, styles } from '../../../components/UI';
import { categories, errorMessage, money, supabase, type Product } from '../../../lib/supabase';

type Filters = { search: string; category: string; min: string; max: string; stock: boolean; sort: 'new' | 'asc' | 'desc' };
const initial: Filters = { search: '', category: '', min: '', max: '', stock: false, sort: 'new' };
const pageSize = 10;

export default function Catalog() {
  const [draft, setDraft] = useState<Filters>(initial);
  const [filters, setFilters] = useState<Filters>(initial);
  const [products, setProducts] = useState<Product[]>([]);
  const [busy, setBusy] = useState(false);
  const [more, setMore] = useState(true);
  const [message, setMessage] = useState('');
  const generation = useRef(0);
  const pending = useRef(false);
  const offset = useRef(0);
  const load = useCallback(async (reset: boolean, currentGeneration: number) => {
    if (pending.current && !reset) return;
    pending.current = true;
    setBusy(true);
    try {
      const start = reset ? 0 : offset.current;
      let query = supabase.from('products').select('*');
      if (filters.search.trim()) query = query.ilike('title', '%' + filters.search.trim() + '%');
      if (filters.category) query = query.in('category', [filters.category]);
      if (filters.min) query = query.gte('price', Number(filters.min));
      if (filters.max) query = query.lte('price', Number(filters.max));
      if (filters.stock) query = query.eq('in_stock', true);
      query = filters.sort === 'new' ? query.order('created_at', { ascending: false }) :
        query.order('price', { ascending: filters.sort === 'asc' });
      const { data, error } = await query.order('id', { ascending: true }).range(start, start + pageSize - 1);
      if (error) throw error;
      if (generation.current !== currentGeneration) return;
      const rows = (data ?? []) as Product[];
      setProducts(previous => reset ? rows : [...previous, ...rows]);
      offset.current = start + rows.length;
      setMore(rows.length === pageSize);
      setMessage('');
    } catch (error) {
      if (generation.current === currentGeneration) setMessage(errorMessage(error));
    } finally {
      if (generation.current === currentGeneration) { pending.current = false; setBusy(false); }
    }
  }, [filters]);
  useEffect(() => {
    const current = ++generation.current;
    setProducts([]); setMore(true); offset.current = 0;
    void load(true, current);
    return () => { generation.current++; };
  }, [load]);
  const apply = () => {
    if ([draft.min, draft.max].some(value => value && (!Number.isFinite(Number(value)) || Number(value) < 0)) ||
      (draft.min && draft.max && Number(draft.min) > Number(draft.max))) {
      setMessage('Перевір діапазон цін.'); return;
    }
    setFilters({ ...draft });
  };
  return <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
    <FlatList data={products} numColumns={2} keyExtractor={item => String(item.id)}
      contentContainerStyle={{ padding: 16, paddingBottom: 24, gap: 12 }}
      columnWrapperStyle={{ gap: 12 }}
      onEndReached={() => { if (more && !pending.current) void load(false, generation.current); }}
      onEndReachedThreshold={0.4}
      ListHeaderComponent={<View style={{ gap: 12 }}>
        <Heading title="Каталог" subtitle="Знайди потрібний товар" />
        <TextInput style={styles.input} placeholder="Пошук за назвою" value={draft.search}
          onChangeText={search => setDraft({ ...draft, search })} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {['', ...categories].map(category => <Pressable key={category} onPress={() => setDraft({ ...draft, category })}
            style={[local.chip, draft.category === category && local.selected]}>
            <Text style={{ color: draft.category === category ? '#fff' : '#263950' }}>{category || 'Усі'}</Text>
          </Pressable>)}
        </ScrollView>
        <View style={styles.row}>
          <TextInput style={[styles.input, { flex: 1 }]} placeholder="Ціна від" keyboardType="decimal-pad" value={draft.min}
            onChangeText={min => setDraft({ ...draft, min })} />
          <TextInput style={[styles.input, { flex: 1 }]} placeholder="Ціна до" keyboardType="decimal-pad" value={draft.max}
            onChangeText={max => setDraft({ ...draft, max })} />
        </View>
        <Pressable onPress={() => setDraft({ ...draft, stock: !draft.stock })}>
          <Text style={styles.label}>{draft.stock ? '☑' : '☐'} Лише в наявності</Text>
        </Pressable>
        <View style={styles.row}>
          {([['new', 'Нові'], ['asc', 'Дешевші'], ['desc', 'Дорожчі']] as const).map(([sort, label]) =>
            <Pressable key={sort} onPress={() => setDraft({ ...draft, sort })}
              style={[local.chip, draft.sort === sort && local.selected]}>
              <Text style={{ color: draft.sort === sort ? '#fff' : '#263950' }}>{label}</Text>
            </Pressable>)}
        </View>
        <Button title="Застосувати фільтри" onPress={apply} />
        <Notice message={message} />
      </View>}
      ListEmptyComponent={!busy ? <Text style={styles.muted}>Товарів не знайдено.</Text> : undefined}
      ListFooterComponent={busy ? <Busy /> : undefined}
      renderItem={({ item }) => <Pressable style={local.card}
        onPress={() => router.push({ pathname: '/(app)/product/[id]', params: { id: String(item.id) } })}>
        <Image source={{ uri: item.image_url }} style={local.image} resizeMode="cover" />
        <View style={{ padding: 10, gap: 4 }}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.label}>{money(item.price)}</Text>
          {!item.in_stock && <Text style={local.unavailable}>Немає в наявності</Text>}
        </View>
      </Pressable>} />
  </SafeAreaView>;
}
const local = StyleSheet.create({
  chip: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 20, backgroundColor: '#e1e7f2' },
  selected: { backgroundColor: '#315bc7' },
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden' },
  image: { width: '100%', height: 125, backgroundColor: '#dce4f1' },
  unavailable: { color: '#a12b3e', fontSize: 12 },
});
