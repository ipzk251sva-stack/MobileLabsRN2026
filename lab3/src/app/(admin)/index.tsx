import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { adminUsers, newsItems, systemLogs } from "../../data/adminData";

type Counts = { news: number; users: number; logs: number };

export default function AdminIndex() {
  const [counts, setCounts] = useState<Counts>({ news: 0, users: 0, logs: 0 });

  useFocusEffect(
    useCallback(() => {
      setCounts({
        news: newsItems.length,
        users: adminUsers.length,
        logs: systemLogs.length,
      });
    }, []),
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Адмінпанель</Text>
      <Text style={styles.subtitle}>Огляд вмісту системи</Text>
      <View style={styles.cards}>
        <CountCard label="Новини" count={counts.news} />
        <CountCard label="Користувачі" count={counts.users} />
        <CountCard label="Записи журналу" count={counts.logs} />
      </View>
    </ScrollView>
  );
}

function CountCard({ label, count }: { label: string; count: number }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.count}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#f8fafc" },
  heading: { color: "#0f172a", fontSize: 26, fontWeight: "700" },
  subtitle: { color: "#64748b", fontSize: 15, marginTop: 6, marginBottom: 24 },
  cards: { gap: 14 },
  card: { backgroundColor: "#ffffff", borderRadius: 14, padding: 20, borderWidth: 1, borderColor: "#e2e8f0" },
  cardLabel: { color: "#64748b", fontSize: 14, fontWeight: "500" },
  count: { color: "#0f172a", fontSize: 30, fontWeight: "700", marginTop: 8 },
});
