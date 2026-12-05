import { router, useLocalSearchParams } from "expo-router";
import { VirtualizedList, Pressable, StyleSheet, Text, View } from "react-native";
import { useNews } from "../../../context/NewsContext";
import { type NewsItem } from "../../../data/adminData";

const ITEM_HEIGHT = 116;

export default function NewsListScreen() {
  const { newsItems } = useNews();
  const { category, status } = useLocalSearchParams<{ category?: string; status?: string }>();
  const filteredNews = newsItems.filter((news) => (!category || news.category === category) && (!status || news.status === status));

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>Новини</Text>
        <View style={styles.actions}>
          <Pressable accessibilityRole="button" onPress={() => router.push("/(admin)/news/filter")} style={styles.filterButton}>
            <Text style={styles.createButtonText}>Фільтр</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => router.push("/(admin)/news/form")} style={styles.createButton}>
            <Text style={styles.createButtonText}>Створити</Text>
          </Pressable>
        </View>
      </View>
      <VirtualizedList
        data={filteredNews}
        getItemCount={(data) => data.length}
        getItem={(data, index) => data[index]}
        getItemLayout={(_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NewsRow item={item} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

function NewsRow({ item }: { item: NewsItem }) {
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/news/[id]", params: { id: item.id } })} style={styles.card}>
      <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
      <View style={styles.metadata}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>
      <Text style={styles.date}>Створено: {new Date(item.createdAt).toLocaleDateString("uk-UA")}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", paddingHorizontal: 16, paddingTop: 16 },
  headingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  heading: { color: "#0f172a", fontSize: 24, fontWeight: "700" },
  actions: { flexDirection: "row", gap: 8 },
  filterButton: { minHeight: 42, justifyContent: "center", paddingHorizontal: 14, borderRadius: 10, backgroundColor: "#475569" },
  createButton: { minHeight: 42, justifyContent: "center", paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#2563eb" },
  createButtonText: { color: "#ffffff", fontWeight: "600" },
  listContent: { paddingBottom: 20 },
  card: { height: ITEM_HEIGHT - 8, marginBottom: 8, padding: 14, borderRadius: 12, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e2e8f0", justifyContent: "center" },
  title: { color: "#0f172a", fontSize: 16, fontWeight: "600" },
  metadata: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  category: { color: "#475569", fontSize: 13 },
  status: { color: "#2563eb", fontSize: 13, fontWeight: "600" },
  date: { color: "#64748b", fontSize: 12, marginTop: 6 },
});
