import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useNews } from "../../../context/NewsContext";
import type { NewsStatus } from "../../../data/adminData";

const statuses: NewsStatus[] = ["Опубліковано", "Чернетка", "На перевірці"];

export default function NewsFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { newsItems, createNews, updateNews } = useNews();
  const existing = id ? newsItems.find((item) => item.id === id) : undefined;
  const [title, setTitle] = useState(existing?.title ?? "");
  const [category, setCategory] = useState(existing?.category ?? "");
  const [status, setStatus] = useState<NewsStatus>(existing?.status ?? "Чернетка");
  const [imageUrl, setImageUrl] = useState(existing?.imageUrl ?? "");
  const [text, setText] = useState(existing?.text ?? "");

  useEffect(() => {
    if (id && !existing) router.replace("/(admin)/news");
  }, [existing, id]);

  function save() {
    const values = { title: title.trim(), category: category.trim(), status, imageUrl: imageUrl.trim(), text: text.trim() };
    if (!values.title || !values.category || !values.text) return;
    if (existing) updateNews(existing.id, values);
    else createNews(values);
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>{existing ? "Редагувати новину" : "Створити новину"}</Text>
      <Field label="Заголовок" value={title} onChangeText={setTitle} />
      <Field label="Категорія" value={category} onChangeText={setCategory} />
      <Text style={styles.label}>Статус</Text>
      <View style={styles.statusOptions}>
        {statuses.map((option) => (
          <Pressable key={option} onPress={() => setStatus(option)} style={[styles.statusOption, status === option && styles.statusOptionSelected]}>
            <Text style={[styles.statusOptionText, status === option && styles.statusOptionTextSelected]}>{option}</Text>
          </Pressable>
        ))}
      </View>
      <Field label="URL зображення" value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" keyboardType="url" />
      <Text style={styles.label}>Текст</Text>
      <TextInput value={text} onChangeText={setText} multiline textAlignVertical="top" style={[styles.input, styles.multiline]} />
      <Pressable accessibilityRole="button" onPress={save} style={styles.saveButton}><Text style={styles.saveText}>Зберегти</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.cancelButton}><Text style={styles.cancelText}>Скасувати</Text></Pressable>
    </ScrollView>
  );
}

function Field(props: { label: string; value: string; onChangeText: (value: string) => void; autoCapitalize?: "none" | "sentences"; keyboardType?: "default" | "url" }) {
  return (
    <View>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput value={props.value} onChangeText={props.onChangeText} autoCapitalize={props.autoCapitalize} keyboardType={props.keyboardType} style={styles.input} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 12, backgroundColor: "#f8fafc" },
  heading: { color: "#0f172a", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  label: { color: "#334155", fontSize: 14, fontWeight: "600", marginBottom: 6 },
  input: { minHeight: 46, borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 10, paddingHorizontal: 12, color: "#0f172a", backgroundColor: "#ffffff" },
  multiline: { minHeight: 140, paddingTop: 12 },
  statusOptions: { gap: 8 },
  statusOption: { padding: 11, borderRadius: 9, borderWidth: 1, borderColor: "#cbd5e1", backgroundColor: "#ffffff" },
  statusOptionSelected: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  statusOptionText: { color: "#334155" },
  statusOptionTextSelected: { color: "#1d4ed8", fontWeight: "600" },
  saveButton: { minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: 10, backgroundColor: "#2563eb", marginTop: 8 },
  saveText: { color: "#ffffff", fontWeight: "700" },
  cancelButton: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  cancelText: { color: "#475569", fontWeight: "600" },
});
