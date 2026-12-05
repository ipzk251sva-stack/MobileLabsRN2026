import { useLogs } from "../../context/LogContext";
import type { SystemLog } from "../../data/adminData";
import { StyleSheet, Text, View, VirtualizedList } from "react-native";

const ITEM_HEIGHT = 112;

export default function LogsScreen() {
  const { logs } = useLogs();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Системні логи</Text>
      <VirtualizedList
        data={logs}
        getItemCount={(data) => data.length}
        getItem={(data, index) => data[index]}
        getItemLayout={(_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LogRow log={item} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

function LogRow({ log }: { log: SystemLog }) {
  return (
    <View style={styles.card}>
      <Text style={styles.event}>{log.event}</Text>
      <Text style={styles.timestamp}>{new Date(log.timestamp).toLocaleString("uk-UA")}</Text>
      <Text style={styles.actor}>Виконавець: {log.actor}</Text>
      <Text style={styles.description}>{log.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", paddingHorizontal: 16, paddingTop: 16 },
  heading: { color: "#0f172a", fontSize: 24, fontWeight: "700", marginBottom: 12 },
  listContent: { paddingBottom: 20 },
  card: { minHeight: ITEM_HEIGHT - 8, marginBottom: 8, padding: 14, borderRadius: 12, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e2e8f0", justifyContent: "center" },
  event: { color: "#0f172a", fontSize: 15, fontWeight: "700", textTransform: "capitalize" },
  timestamp: { color: "#64748b", fontSize: 12, marginTop: 4 },
  actor: { color: "#475569", fontSize: 13, marginTop: 6 },
  description: { color: "#334155", fontSize: 13, marginTop: 4 },
});
