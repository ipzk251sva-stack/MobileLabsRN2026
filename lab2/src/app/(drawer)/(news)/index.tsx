import { memo, useCallback, useState } from "react";
import { router } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  type ListRenderItemInfo,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { mockNews, type NewsItem } from "../../../data/news";

const PAGE_SIZE = 20;
const ITEM_HEIGHT = 170;
const TOTAL_NEWS = mockNews.length;

type NewsCardProps = { item: NewsItem; onPress: (id: number) => void };

const NewsCard = memo(function NewsCard({ item, onPress }: NewsCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Відкрити новину: ${item.title}`}
      onPress={() => onPress(item.id)}
      style={styles.card}
    >
      <View style={styles.cardMeta}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>{item.publishedAt}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text numberOfLines={3} style={styles.summary}>{item.summary}</Text>
    </Pressable>
  );
});

export default function NewsRoute() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setVisibleCount(PAGE_SIZE);
    setRefreshing(false);
  }, []);

  const onEndReached = useCallback(() => {
    if (loadingMore || visibleCount >= TOTAL_NEWS) return;
    setLoadingMore(true);
    setVisibleCount((current) => Math.min(current + PAGE_SIZE, TOTAL_NEWS));
    setLoadingMore(false);
  }, [loadingMore, visibleCount]);

  const openNews = useCallback((id: number) => {
    router.push({ pathname: "/(drawer)/(news)/[id]", params: { id: String(id) } });
  }, []);

  const renderItem = useCallback(({ item }: ListRenderItemInfo<NewsItem>) => (
    <NewsCard item={item} onPress={openNews} />
  ), [openNews]);

  const getItemLayout = useCallback((_: ArrayLike<NewsItem> | null | undefined, index: number) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  }), []);

  const listFooter = loadingMore ? (
    <ActivityIndicator accessibilityLabel="Завантаження новин" style={styles.footer} />
  ) : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={mockNews.slice(0, visibleCount)}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        getItemLayout={getItemLayout}
        onRefresh={onRefresh}
        refreshing={refreshing}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={<Text style={styles.header}>Стрічка новин</Text>}
        ListFooterComponent={listFooter}
        contentContainerStyle={styles.listContent}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f3f5f8" },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  header: { color: "#172033", fontSize: 28, fontWeight: "700", paddingTop: 18, paddingBottom: 14 },
  card: {
    height: ITEM_HEIGHT - 12,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    shadowColor: "#172033",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardMeta: { flexDirection: "row", justifyContent: "space-between", marginBottom: 9 },
  category: { color: "#2563eb", fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  date: { color: "#768198", fontSize: 12 },
  title: { color: "#172033", fontSize: 17, fontWeight: "700", lineHeight: 22, marginBottom: 7 },
  summary: { color: "#536078", fontSize: 14, lineHeight: 20 },
  footer: { paddingVertical: 18 },
});
