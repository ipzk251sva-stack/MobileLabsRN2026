import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NewsStatus } from "../../../data/adminData";
import { useNews } from "../../../context/NewsContext";

const statuses: NewsStatus[] = ["Опубліковано", "Чернетка", "На перевірці"];

export default function NewsFilterScreen() {
  const { newsItems } = useNews();
  const { category: activeCategory, status: activeStatus } = useLocalSearchParams<{ category?: string; status?: NewsStatus }>();
  const [category, setCategory] = useState(activeCategory ?? "");
  const [status, setStatus] = useState<NewsStatus | "">(activeStatus ?? "");
  const categories = [...new Set(newsItems.map((news) => news.category))];

  function applyFilters() {
    router.navigate({ pathname: "/(admin)/news", params: { category: category || undefined, status: status || undefined } });
  }

  function resetFilters() {
    setCategory("");
    setStatus("");
    router.navigate("/(admin)/news");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Фільтр новин</Text>
      <Text style={styles.label}>Категорія</Text>
      <View style={styles.options}>
        <Option label="Усі категорії" selected={!category} onPress={() => setCategory("")} />
        {categories.map((option) => <Option key={option} label={option} selected={category === option} onPress={() => setCategory(option)} />)}
      </View>
      <Text style={styles.label}>Статус</Text>
      <View style={styles.options}>
        <Option label="Усі статуси" selected={!status} onPress={() => setStatus("")} />
        {statuses.map((option) => <Option key={option} label={option} selected={status === option} onPress={() => setStatus(option)} />)}
      </View>
      <Pressable accessibilityRole="button" onPress={applyFilters} style={styles.applyButton}><Text style={styles.applyText}>Застосувати</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={resetFilters} style={styles.resetButton}><Text style={styles.resetText}>Скинути фільтри</Text></Pressable>
    </ScrollView>
  );
}

function Option({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress} style={[styles.option, selected && styles.optionSelected]}><Text style={[styles.optionText, selected && styles.optionTextSelected]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 10, backgroundColor: "#f8fafc" },
  heading: { color: "#0f172a", fontSize: 21, fontWeight: "700", marginBottom: 8 },
  label: { color: "#334155", fontSize: 14, fontWeight: "600", marginTop: 4 },
  options: { gap: 7 },
  option: { minHeight: 42, justifyContent: "center", paddingHorizontal: 12, borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 9, backgroundColor: "#ffffff" },
  optionSelected: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  optionText: { color: "#334155" },
  optionTextSelected: { color: "#1d4ed8", fontWeight: "600" },
  applyButton: { minHeight: 46, justifyContent: "center", alignItems: "center", backgroundColor: "#2563eb", borderRadius: 10, marginTop: 8 },
  applyText: { color: "#ffffff", fontWeight: "700" },
  resetButton: { minHeight: 42, justifyContent: "center", alignItems: "center" },
  resetText: { color: "#475569", fontWeight: "600" },
});
