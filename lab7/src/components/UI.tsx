import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function Page({ children }: PropsWithChildren) {
  return <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>{children}</ScrollView>
  </SafeAreaView>;
}
export function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  return <View style={styles.heading}>
    <Text style={styles.eyebrow}>LAB 7 · SUPABASE</Text>
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.muted}>{subtitle}</Text> : null}
  </View>;
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <TextInput placeholderTextColor="#697586" style={styles.input} {...props} />
  </View>;
}
export function Button({ title, onPress, disabled, secondary }: {
  title: string; onPress: () => void; disabled?: boolean; secondary?: boolean;
}) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
    style={[styles.button, secondary && styles.secondary, disabled && { opacity: 0.55 }]}>
    <Text style={[styles.buttonText, secondary && { color: '#234aa5' }]}>{title}</Text>
  </Pressable>;
}
export function Busy() { return <ActivityIndicator color="#315bc7" style={{ margin: 20 }} />; }
export function Notice({ message }: { message: string }) {
  return message ? <Text accessibilityLiveRegion="polite" style={styles.notice}>{message}</Text> : null;
}
export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f3f9' },
  page: { padding: 20, paddingBottom: 32, gap: 14 },
  heading: { gap: 5, marginBottom: 8 },
  eyebrow: { fontSize: 12, letterSpacing: 1.5, fontWeight: '700', color: '#52699f' },
  title: { fontSize: 30, fontWeight: '800', color: '#182b56' },
  muted: { fontSize: 15, color: '#526174' },
  field: { gap: 6 },
  label: { color: '#263950', fontWeight: '700', fontSize: 15 },
  input: { backgroundColor: '#fff', borderColor: '#d1d8e4', borderWidth: 1, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 11, minHeight: 46, color: '#182b56', fontSize: 16 },
  button: { backgroundColor: '#315bc7', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#315bc7' },
  secondary: { backgroundColor: 'transparent', borderColor: '#315bc7' },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  notice: { color: '#9c2939', fontSize: 15 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, gap: 8 },
  cardTitle: { color: '#182b56', fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
