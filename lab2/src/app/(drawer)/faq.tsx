import { SectionList, StyleSheet, Text, View } from "react-native";

type FAQItem = { question: string; answer: string };
type FAQSection = { title: string; data: FAQItem[] };

const FAQ_SECTIONS: FAQSection[] = [
  {
    title: "Обліковий запис",
    data: [
      { question: "Як увійти в застосунок?", answer: "Натисніть кнопку «Увійти» на екрані авторизації." },
      { question: "Як вийти з облікового запису?", answer: "Натисніть «Вийти» у верхній частині екрана новин." },
    ],
  },
  {
    title: "Новини",
    data: [
      { question: "Як відкрити новину?", answer: "Натисніть картку новини у стрічці, щоб переглянути її деталі." },
      { question: "Як оновити стрічку?", answer: "Потягніть список новин униз, щоб повернутися до початку стрічки." },
      { question: "Як завантажити більше новин?", answer: "Прокрутіть стрічку донизу — наступна порція завантажиться автоматично." },
    ],
  },
  {
    title: "Використання застосунку",
    data: [
      { question: "Де знайти відповіді на типові запитання?", answer: "Відкрийте розділ FAQ через меню Drawer." },
      { question: "Що робити, якщо новина не відкривається?", answer: "Поверніться до стрічки та спробуйте відкрити картку ще раз." },
    ],
  },
];

export default function FAQScreen() {
  return (
    <SectionList
      sections={FAQ_SECTIONS}
      keyExtractor={(item, index) => `${item.question}-${index}`}
      renderSectionHeader={({ section }) => (
        <Text style={styles.sectionTitle}>{section.title}</Text>
      )}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.question}>{item.question}</Text>
          <Text style={styles.answer}>{item.answer}</Text>
        </View>
      )}
      contentContainerStyle={styles.content}
      stickySectionHeadersEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, backgroundColor: "#f3f5f8", flexGrow: 1 },
  sectionTitle: { color: "#172033", fontSize: 20, fontWeight: "700", marginTop: 18, marginBottom: 10 },
  card: { padding: 16, borderRadius: 14, backgroundColor: "#fff", marginBottom: 10 },
  question: { color: "#172033", fontSize: 16, fontWeight: "700", marginBottom: 8 },
  answer: { color: "#536078", fontSize: 14, lineHeight: 21 },
});
