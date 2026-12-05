# Лабораторна робота №6 — Хмарна інфраструктура мобільних застосунків

**Тема:** Хмарна інфраструктура мобільних застосунків: Firebase та Firestore.

## Реалізовано

- Реєстрація користувача за email і паролем.
- Вхід та вихід з акаунта.
- Збереження авторизації між запусками через AsyncStorage.
- Створення, перегляд і редагування профілю: ім’я, вік і місто.
- Збереження профілю в `users/{uid}` у Cloud Firestore.
- Відновлення пароля через лист Firebase Authentication.
- Видалення акаунта після підтвердження та повторного введення пароля.
- Firestore Security Rules, що дозволяють доступ лише до власного документа.

## Запуск

Потрібні Node.js і npm. Із папки `lab6` виконай:

```bash
npm install
npx expo start
```

Для Android можна запустити `npm run android` або відсканувати QR-код Expo Go.

Firebase-проєкт: `lab6-6dc3b`. Конфігурація клієнта міститься у `src/lib/firebase.ts`. Це клієнтська конфігурація Firebase; доступ до даних обмежують правила `firestore.rules`.

## Firestore Security Rules

Скопіюй вміст `firestore.rules` у **Firestore → Rules** у Firebase Console та натисни **Publish**. Правила дозволяють читати, створювати, змінювати й видаляти лише документ, ID якого збігається з UID авторизованого користувача.

## Скріншоти роботи застосунку

### Вхід

<img src="screenshots/login.jpg" width="280" alt="Екран входу">

### Профіль користувача

<img src="screenshots/profile.png" width="280" alt="Профіль користувача">

### Збереження профілю у Firestore

<img src="screenshots/profile-saved.png" width="280" alt="Підтвердження збереження профілю">

### Підтвердження видалення акаунта

<img src="screenshots/delete-confirmation.png" width="280" alt="Підтвердження видалення акаунта">

### Повторне введення пароля для видалення

<img src="screenshots/delete-reauthentication.png" width="280" alt="Повторне підтвердження паролем">

На скріншотах профілю приховано адресу електронної пошти та UID.

## Контрольні запитання

### 1. Які методи Firebase Authentication використовуються?

Для реєстрації використовується `createUserWithEmailAndPassword`, для входу — `signInWithEmailAndPassword`, для виходу — `signOut`, для скидання пароля — `sendPasswordResetEmail`. `onAuthStateChanged` повідомляє застосунок про зміну стану авторизації. Сесія зберігається через `getReactNativePersistence(AsyncStorage)`.

### 2. Як організовані дані Cloud Firestore і які методи виконують CRUD?

Дані зберігаються в колекції `users`, а ID документа дорівнює UID користувача. `getDoc` читає профіль, `setDoc` створює документ, `updateDoc` змінює його, `deleteDoc` видаляє.

### 3. Як обмежений доступ до документа користувача?

Firestore Security Rules перевіряють, що `request.auth.uid` збігається з ID документа. Клієнтський код також звертається лише до `users/{user.uid}`. Самої перевірки в клієнті недостатньо: клієнт можна змінити, а запити до бази мають перевірятися на сервері правилами Firestore.

## Висновок

У роботі створено мобільний застосунок із Firebase Authentication і Cloud Firestore. Реалізовано керування акаунтом, профілем користувача, збереження авторизації та обмеження доступу правилами безпеки.
