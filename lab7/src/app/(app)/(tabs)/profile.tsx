import { useCallback, useState } from 'react';
import { Alert, Text } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Button, Field, Heading, Notice, Page, styles } from '../../../components/UI';
import { useAuth } from '../../../context/AuthContext';
import { errorMessage, supabase } from '../../../lib/supabase';

export default function ProfileScreen() {
  const { session } = useAuth();
  const id = session?.user.id;
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otherId, setOtherId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  useFocusEffect(useCallback(() => {
    let active = true;
    if (id) void (async () => {
      const { data, error } = await supabase.from('profiles').select('username,phone').eq('id', id).single();
      if (!active) return;
      if (error) setMessage(errorMessage(error));
      else { setUsername(data.username ?? ''); setPhone(data.phone ?? ''); }
    })();
    return () => { active = false; };
  }, [id]));
  const run = async (action: () => Promise<void>) => {
    setBusy(true); setMessage('');
    try { await action(); } catch (error) { setMessage(errorMessage(error)); }
    finally { setBusy(false); }
  };
  const save = async () => {
    if (!id || !username.trim()) { setMessage('Вкажи ім’я.'); return; }
    await run(async () => {
      const { error } = await supabase.from('profiles').update({ username: username.trim(), phone: phone.trim() }).eq('id', id);
      if (error) throw error;
      setMessage('Профіль збережено.');
    });
  };
  const changePassword = async () => {
    if (password.length < 6) { setMessage('Пароль має містити щонайменше 6 символів.'); return; }
    await run(async () => {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setPassword(''); setMessage('Пароль змінено.');
    });
  };
  const checkAccess = async () => {
    if (!otherId.trim() || otherId.trim() === id) { setMessage('Вкажи UUID іншого користувача.'); return; }
    await run(async () => {
      const { data, error } = await supabase.from('orders').select('id').eq('user_id', otherId.trim());
      if (error) throw error;
      setMessage('Чужих замовлень у відповіді: ' + (data?.length ?? 0));
    });
  };
  return <Page>
    <Heading title="Профіль" subtitle={session?.user.email} />
    <Field label="Ім’я" value={username} onChangeText={setUsername} />
    <Field label="Телефон" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
    <Button title="Зберегти профіль" disabled={busy} onPress={() => void save()} />
    <Field label="Новий пароль" value={password} onChangeText={setPassword} secureTextEntry />
    <Button secondary title="Змінити пароль" disabled={busy} onPress={() => void changePassword()} />
    <Field label="UUID іншого користувача для перевірки RLS" value={otherId} onChangeText={setOtherId} autoCapitalize="none" />
    <Button secondary title="Перевірити доступ до замовлень" disabled={busy} onPress={() => void checkAccess()} />
    <Notice message={message} />
    <Text style={styles.muted}>UID: {id}</Text>
    <Button secondary title="Вийти" disabled={busy} onPress={() => void run(async () => {
      const { error } = await supabase.auth.signOut(); if (error) throw error;
    })} />
  </Page>;
}
