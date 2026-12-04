import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const photos = [
  { id: 1, color: "#dce8ff" },
  { id: 2, color: "#fce4d8" },
  { id: 3, color: "#dff2e5" },
  { id: 4, color: "#f4e2fa" },
  { id: 5, color: "#fff0c9" },
  { id: 6, color: "#d8f0f2" },
  { id: 7, color: "#f8dfe7" },
  { id: 8, color: "#e6e4d8" },
];

export default function Gallery() {
  const [mode, setMode] = useState<"grid" | "list">("grid");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Фотогалерея</Text>

      <View style={styles.modeSwitch}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: mode === "grid" }}
          onPress={() => setMode("grid")}
          style={[styles.modeButton, mode === "grid" && styles.activeButton]}
        >
          <Text style={[styles.modeText, mode === "grid" && styles.activeText]}>
            Сітка
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: mode === "list" }}
          onPress={() => setMode("list")}
          style={[styles.modeButton, mode === "list" && styles.activeButton]}
        >
          <Text style={[styles.modeText, mode === "list" && styles.activeText]}>
            Список
          </Text>
        </Pressable>
      </View>

      <View style={styles.gallery}>
        {photos.map((photo) => (
          <View
            key={photo.id}
            style={[
              styles.card,
              { backgroundColor: photo.color },
              mode === "list" && styles.listCard,
            ]}
          >
            <View style={[styles.thumbnail, mode === "list" && styles.listThumbnail]}>
              <Text style={styles.photoLabel}>Фото {photo.id}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f4f7fb",
  },
  title: {
    color: "#202b3c",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  modeSwitch: {
    alignSelf: "flex-start",
    flexDirection: "row",
    padding: 4,
    borderRadius: 12,
    backgroundColor: "#e5ebf4",
    marginBottom: 20,
  },
  modeButton: {
    minWidth: 86,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    paddingHorizontal: 14,
  },
  activeButton: {
    backgroundColor: "#234f9b",
  },
  modeText: {
    color: "#526174",
    fontSize: 14,
    fontWeight: "600",
  },
  activeText: {
    color: "#ffffff",
  },
  gallery: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  card: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 14,
    overflow: "hidden",
    padding: 10,
  },
  listCard: {
    width: "100%",
    aspectRatio: undefined,
    height: 112,
    flexDirection: "row",
  },
  thumbnail: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    backgroundColor: "rgba(255, 255, 255, 0.45)",
  },
  listThumbnail: {
    alignItems: "flex-start",
    paddingHorizontal: 18,
  },
  photoLabel: {
    color: "#234f9b",
    fontSize: 16,
    fontWeight: "700",
  },
});
