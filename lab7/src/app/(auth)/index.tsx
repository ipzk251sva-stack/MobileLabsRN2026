import { useState } from 'react';
import { Button, Field, Heading, Notice, Page } from '../../components/UI';
import { errorMessage, supabase } from '../../lib/supabase';

export default function SignInScreen() {
  const [register, setRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setMessage('');
    if (!email.trim() || password.length < 6 || (register && !name.trim())) {
      setMessage('Вкажи email, пароль від 6 символів і, для реєстрації, ім’я.');
      return;
    }
    setBusy(true);
    try {
      const { data, error } = register
        ? await supabase.auth.signUp({ email: email.trim(), password, options: { data: { username: name.trim() } } })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      if (!data.session) setMessage('Сесію не створено. Перевір налаштування Confirm email у Supabase.');
    } catch (error) {
      setMessage(register ? errorMessage(error) : 'Не вдалося увійти. Перевір email і пароль.');
    } finally { setBusy(false); }
  };
  return <Page>
    <Heading title={register ? 'Реєстрація' : 'Вхід'} subtitle="Магазин на Supabase" />
    {register && <Field label="Ім’я" value={name} onChangeText={setName} placeholder="Ваше ім’я" />}
    <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="name@example.com" />
    <Field label="Пароль" value={password} onChangeText={setPassword} secureTextEntry placeholder="Від 6 символів" />
    <Notice message={message} />
    <Button title={register ? 'Зареєструватися' : 'Увійти'} disabled={busy} onPress={() => void submit()} />
    <Button secondary title={register ? 'Уже є акаунт — увійти' : 'Зареєструватися'} onPress={() => { setRegister(!register); setMessage(''); }} />
  </Page>;
}
