import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Directory, File, Paths } from "expo-file-system";

type Entry = File | Directory;
type Dialog = "folder" | "file" | "edit" | null;

const formatGigabytes = (value: number | null | undefined) =>
  value == null ? "Невідомо" : `${(value / 1024 ** 3).toFixed(2)} ГБ`;

const formatBytes = (value: number | null | undefined) => {
  if (value == null) return "Невідомо";
  if (value < 1024) return `${value} Б`;
  if (value < 1024 ** 2) return `${(value / 1024).toFixed(1)} КБ`;
  return `${(value / 1024 ** 2).toFixed(1)} МБ`;
};

export default function Index() {
  const [directory, setDirectory] = useState<Directory>(() => new Directory(Paths.document));
  const [entries, setEntries] = useState<Entry[]>([]);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [editingFile, setEditingFile] = useState<File | null>(null);
  const [stats, setStats] = useState<{ total: number | null; free: number | null }>({ total: null, free: null });

  const refresh = useCallback(() => {
    try { setEntries(directory.list().sort((a, b) => Number(b instanceof Directory) - Number(a instanceof Directory) || a.name.localeCompare(b.name))); }
    catch (error) { Alert.alert("Помилка", error instanceof Error ? error.message : "Не вдалося прочитати папку."); setEntries([]); }
  }, [directory]);

  useEffect(() => {
    refresh();
    try { setStats({ total: Paths.totalDiskSpace, free: Paths.availableDiskSpace }); }
    catch { setStats({ total: null, free: null }); }
  }, [refresh]);

  const occupied = stats.total != null && stats.free != null ? Math.max(0, stats.total - stats.free) : null;
  const isRoot = directory.uri.replace(/\/$/, "") === Paths.document.uri.replace(/\/$/, "");
  const parent = useMemo(() => directory.parentDirectory, [directory]);

  const closeDialog = () => { setDialog(null); setName(""); setContent(""); setEditingFile(null); };
  const openCreate = (type: "folder" | "file") => { setName(""); setContent(""); setDialog(type); };
  const validName = (value: string) => value.trim().length > 0 && !/[\\/:*?"<>|]/.test(value.trim()) && value.trim() !== "." && value.trim() !== "..";

  const create = async () => {
    const clean = name.trim();
    if (!validName(clean)) { Alert.alert("Некоректна назва", "Вкажіть назву без символів \\ / : * ? \" < > |."); return; }
    const fileName = dialog === "file" && !clean.toLowerCase().endsWith(".txt") ? clean + ".txt" : clean;
    try {
      if (directory.list().some(item => item.name.toLowerCase() === fileName.toLowerCase())) { Alert.alert("Назва зайнята", "Файл або папка з такою назвою вже існує."); return; }
      if (dialog === "folder") new Directory(directory, clean).create();
      else { const file = new File(directory, fileName); file.create(); await file.write(content); }
      closeDialog(); refresh();
    } catch (error) { Alert.alert("Помилка", error instanceof Error ? error.message : "Не вдалося створити елемент."); }
  };

  const openText = async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".txt")) { showDetails(file); return; }
    try { setEditingFile(file); setContent(await file.text()); setDialog("edit"); }
    catch (error) { Alert.alert("Помилка читання", error instanceof Error ? error.message : "Не вдалося відкрити файл."); }
  };

  const save = async () => {
    if (!editingFile) return;
    try { await editingFile.write(content); closeDialog(); refresh(); }
    catch (error) { Alert.alert("Помилка", error instanceof Error ? error.message : "Не вдалося зберегти файл."); }
  };

  const showDetails = (file: File) => {
    const extension = file.name.includes(".") ? file.name.split(".").pop() : "без розширення";
    const modified = file.modificationTime ? new Date(file.modificationTime).toLocaleString("uk-UA") : "Невідомо";
    Alert.alert("Деталі файла", `Назва: ${file.name}\nТип / розширення: ${file.type || extension}\nРозмір: ${formatBytes(file.size)}\nОстання зміна: ${modified}`);
  };

  const confirmDelete = (item: Entry) => Alert.alert("Видалити?", `Буде видалено «${item.name}»${item instanceof Directory ? " та весь її вміст" : ""}.`, [
    { text: "Скасувати", style: "cancel" },
    { text: "Видалити", style: "destructive", onPress: () => {
      try { item.delete(); refresh(); } catch (error) { Alert.alert("Помилка", error instanceof Error ? error.message : "Не вдалося видалити елемент."); }
    } },
  ]);

  return <SafeAreaView style={styles.safe}>
    <View style={styles.container}>
      <Text style={styles.title}>Файловий менеджер</Text>
      <View style={styles.stats}>
        <Text style={styles.stat}>Загалом: {formatGigabytes(stats.total)}</Text>
        <Text style={styles.stat}>Вільно: {formatGigabytes(stats.free)}</Text>
        <Text style={styles.stat}>Зайнято: {formatGigabytes(occupied)}</Text>
      </View>
      <View style={styles.pathRow}>
        <Pressable disabled={isRoot} onPress={() => setDirectory(parent)} style={[styles.upButton, isRoot && styles.disabled]}><Text style={styles.buttonText}>↑ Вище</Text></Pressable>
        <Text numberOfLines={2} style={styles.path}>{isRoot ? "Документи" : directory.name}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable onPress={() => openCreate("folder")} style={styles.action}><Text style={styles.buttonText}>＋ Папка</Text></Pressable>
        <Pressable onPress={() => openCreate("file")} style={styles.action}><Text style={styles.buttonText}>＋ TXT-файл</Text></Pressable>
      </View>
      <FlatList data={entries} keyExtractor={item => item.uri} contentContainerStyle={entries.length ? undefined : styles.emptyList} ListEmptyComponent={<Text style={styles.empty}>Папка порожня</Text>}
        renderItem={({ item }) => {
          const folder = item instanceof Directory;
          return <View style={styles.row}>
            <Pressable style={styles.entry} onPress={() => folder ? setDirectory(item) : void openText(item as File)} onLongPress={() => !folder && showDetails(item as File)}>
              <Text style={styles.icon}>{folder ? "📁" : "📄"}</Text><View style={styles.entryText}><Text numberOfLines={1} style={styles.entryName}>{item.name}</Text><Text style={styles.meta}>{folder ? "Папка" : formatBytes((item as File).size)}</Text></View>
            </Pressable>
            {!folder && <Pressable onPress={() => showDetails(item as File)} style={styles.smallButton}><Text>ℹ</Text></Pressable>}
            <Pressable onPress={() => confirmDelete(item)} style={styles.smallButton}><Text style={styles.delete}>⌫</Text></Pressable>
          </View>;
        }} />
    </View>
    <Modal visible={dialog !== null} transparent animationType="fade" onRequestClose={closeDialog}>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>{dialog === "folder" ? "Нова папка" : dialog === "file" ? "Новий TXT-файл" : "Редагувати TXT-файл"}</Text>
          {dialog !== "edit" ? <TextInput value={name} onChangeText={setName} placeholder={dialog === "file" ? "Назва файлу" : "Назва папки"} autoFocus style={styles.input} /> : <Text style={styles.fileLabel}>{editingFile?.name}</Text>}
          {(dialog === "file" || dialog === "edit") && <ScrollView keyboardShouldPersistTaps="handled"><TextInput value={content} onChangeText={setContent} placeholder="Вміст файла" multiline textAlignVertical="top" style={[styles.input, styles.contentInput]} /></ScrollView>}
          <View style={styles.modalActions}><Pressable onPress={closeDialog} style={styles.cancel}><Text>Скасувати</Text></Pressable><Pressable onPress={dialog === "edit" ? save : create} style={styles.primary}><Text style={styles.buttonText}>{dialog === "edit" ? "Зберегти" : "Створити"}</Text></Pressable></View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f4f6fb" }, container: { flex: 1, paddingHorizontal: 18, paddingTop: 12 },
  title: { fontSize: 25, fontWeight: "800", color: "#172554", marginBottom: 14 },
  stats: { backgroundColor: "#e0eaff", borderRadius: 14, padding: 12, gap: 4, marginBottom: 14 },
  stat: { color: "#1e3a8a", fontSize: 14, fontWeight: "600" },
  pathRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 },
  upButton: { backgroundColor: "#334e9b", borderRadius: 10, paddingVertical: 10, paddingHorizontal: 12 }, disabled: { opacity: 0.4 },
  buttonText: { color: "#fff", fontWeight: "700" }, path: { flex: 1, fontSize: 12, color: "#475569" },
  actions: { flexDirection: "row", gap: 10, marginBottom: 12 }, action: { flex: 1, backgroundColor: "#28765c", padding: 12, borderRadius: 11, alignItems: "center" },
  emptyList: { flexGrow: 1, justifyContent: "center" }, empty: { textAlign: "center", color: "#64748b", fontSize: 16 },
  row: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 13, paddingHorizontal: 10, marginBottom: 8, minHeight: 68 },
  entry: { flex: 1, flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 10 }, icon: { fontSize: 24 },
  entryText: { flex: 1 }, entryName: { fontSize: 15, fontWeight: "700", color: "#1e293b" }, meta: { color: "#64748b", fontSize: 12, marginTop: 3 },
  smallButton: { padding: 10 }, delete: { color: "#b91c1c", fontSize: 18 }, overlay: { flex: 1, backgroundColor: "#0008", justifyContent: "center", padding: 20 },
  modal: { backgroundColor: "#fff", borderRadius: 18, padding: 20, maxHeight: "85%" }, modalTitle: { fontSize: 20, fontWeight: "800", marginBottom: 14, color: "#172554" },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 10, padding: 12, fontSize: 16, color: "#1e293b", marginBottom: 12 }, contentInput: { minHeight: 160 },
  fileLabel: { marginBottom: 12, color: "#64748b" }, modalActions: { flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 8 },
  cancel: { paddingVertical: 12, paddingHorizontal: 14 }, primary: { backgroundColor: "#334e9b", paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10 },
});
