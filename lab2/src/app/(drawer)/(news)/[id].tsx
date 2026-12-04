import { router, useLocalSearchParams } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { mockNews } from "../../../data/news";

export default function NewsDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const newsId = Array.isArray(id) ? id[0] : id;
  const news = mockNews.find((item) => item.id === Number(newsId));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Назад до новин</Text>
        </Pressable>
        {news ? (
          <>
            <Text style={styles.category}>{news.category}</Text>
            <Text style={styles.title}>{news.title}</Text>
            <Text style={styles.date}>{news.publishedAt}</Text>
            <Text style={styles.body}>{news.summary}</Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Новину не знайдено</Text>
            <Text style={styles.body}>Перевірте адресу або поверніться до стрічки.</Text>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f3f5f8" },
  container: { flexGrow: 1, padding: 24 },
  backButton: { alignSelf: "flex-start", minHeight: 44, justifyContent: "center", marginBottom: 20 },
  backButtonText: { color: "#2563eb", fontSize: 16, fontWeight: "600" },
  category: { color: "#2563eb", fontSize: 13, fontWeight: "700", textTransform: "uppercase", marginBottom: 12 },
  title: { color: "#172033", fontSize: 28, fontWeight: "700", lineHeight: 35, marginBottom: 12 },
  date: { color: "#768198", fontSize: 14, marginBottom: 24 },
  body: { color: "#354158", fontSize: 17, lineHeight: 27 },
});
