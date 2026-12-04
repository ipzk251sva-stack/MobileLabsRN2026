import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Ionicons name="school" size={26} color="#234f9b" />
          </View>

          <View style={styles.titleBlock}>
            <Text style={styles.title}>Лабораторна робота 1</Text>
            <Text style={styles.subtitle}>Розробка мобільних додатків</Text>
          </View>

          <View style={styles.settingsButton}>
            <Ionicons name="settings" size={21} color="#ffffff" />
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#8190a5" />
          <TextInput
            placeholder="Пошук..."
            placeholderTextColor="#8190a5"
            style={styles.searchInput}
          />
        </View>
        <View style={styles.card}>
          <View style={styles.cardImage}>
            <Ionicons name="school" size={46} color="#ffffff" />
            <Text style={styles.imageLabel}>НОВИНИ УНІВЕРСИТЕТУ</Text>
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>
              Житомирська політехніка — новини та події
            </Text>
            <Text style={styles.cardDate}>Приклад новини</Text>
            <Text style={styles.cardDescription}>
              Тут можна розміщувати актуальні новини, оголошення та інформацію про
              події університету.
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardImage}>
            <Ionicons name="school" size={46} color="#ffffff" />
            <Text style={styles.imageLabel}>НОВИНИ УНІВЕРСИТЕТУ</Text>
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>
              Оголошення для студентів
            </Text>
            <Text style={styles.cardDate}>Приклад оголошення</Text>
            <Text style={styles.cardDescription}>
              Тут можна розмістити корисну інформацію для студентів університету.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f7fb",
  },
  container: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#e6eefb",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#202b3c",
  },
  subtitle: {
    fontSize: 12,
    color: "#718096",
    marginTop: 3,
  },
  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#234f9b",
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    height: 48,
    borderWidth: 1,
    borderColor: "#d5deea",
    borderRadius: 12,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#202b3c",
    marginLeft: 8,
  },
  card: {
  marginTop: 18,
  backgroundColor: "#ffffff",
  borderRadius: 14,
  overflow: "hidden",
  borderWidth: 1,
  borderColor: "#e1e7ef",
  },
  cardImage: {
  height: 170,
  backgroundColor: "#315fa5",
  alignItems: "center",
  justifyContent: "center",
  },
  imageLabel: {
  color: "#ffffff",
  fontSize: 13,
  fontWeight: "700",
  marginTop: 8,
  },
  cardContent: {
  padding: 14,
  },
  cardTitle: {
  color: "#202b3c",
  fontSize: 16,
  fontWeight: "700",
  },
  cardDate: {
  color: "#718096",
  fontSize: 12,
  marginTop: 7,
  },
  cardDescription: {
  color: "#526174",
  fontSize: 14,
  lineHeight: 20,
  marginTop: 8,
  },
});
