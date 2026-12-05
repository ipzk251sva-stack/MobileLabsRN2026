import { router, useLocalSearchParams } from "expo-router";
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useNews } from "../../../context/NewsContext";

export default function NewsDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { newsItems, deleteNews } = useNews();
  const news = newsItems.find((item) => item.id === id);

  if (!news) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.notFound}>Новину не знайдено. Перевірте посилання та спробуйте ще раз.</Text>
        <BackButton />
      </View>
    );
  }

  function confirmDelete() {
    Alert.alert("Видалити новину?", "Цю дію неможливо скасувати.", [
      { text: "Скасувати", style: "cancel" },
      { text: "Видалити", style: "destructive", onPress: () => { deleteNews(news.id); router.replace("/(admin)/news"); } },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable accessibilityRole="button" onPress={() => router.replace("/(admin)/news")} style={styles.backButton}><Text style={styles.backText}>Назад до новин</Text></Pressable>
      <Image source={{ uri: news.imageUrl }} style={styles.image} accessibilityLabel={news.title} />
      <Text style={styles.title}>{news.title}</Text>
      <View style={styles.metadata}><Text style={styles.category}>{news.category}</Text><Text style={styles.status}>{news.status}</Text></View>
      <Text style={styles.date}>Створено: {new Date(news.createdAt).toLocaleDateString("uk-UA")}</Text>
      <Text style={styles.body}>{news.text}</Text>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/(admin)/news/form", params: { id: news.id } })} style={styles.editButton}><Text style={styles.backText}>Редагувати</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={confirmDelete} style={styles.deleteButton}><Text style={styles.backText}>Видалити</Text></Pressable>
      </View>
    </ScrollView>
  );
}

function BackButton() {
  return <Pressable accessibilityRole="button" onPress={() => router.replace("/(admin)/news")} style={styles.backButton}><Text style={styles.backText}>Назад до новин</Text></Pressable>;
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#f8fafc" },
  emptyContainer: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f8fafc" },
  notFound: { color: "#334155", fontSize: 16, marginBottom: 20 },
  backButton: { alignSelf: "flex-start", minHeight: 44, justifyContent: "center", paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#2563eb", marginBottom: 20 },
  backText: { color: "#ffffff", fontSize: 15, fontWeight: "600" },
  image: { width: "100%", aspectRatio: 16 / 9, borderRadius: 14, backgroundColor: "#e2e8f0", marginBottom: 20 },
  title: { color: "#0f172a", fontSize: 24, lineHeight: 31, fontWeight: "700" },
  metadata: { flexDirection: "row", justifyContent: "space-between", marginTop: 14 },
  category: { color: "#475569", fontSize: 14 },
  status: { color: "#2563eb", fontSize: 14, fontWeight: "600" },
  date: { color: "#64748b", fontSize: 13, marginTop: 10 },
  body: { color: "#334155", fontSize: 16, lineHeight: 25, marginTop: 20 },
  actions: { flexDirection: "row", gap: 12, marginTop: 24, marginBottom: 24 },
  editButton: { minHeight: 44, justifyContent: "center", paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#2563eb" },
  deleteButton: { minHeight: 44, justifyContent: "center", paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#b91c1c" },
});
