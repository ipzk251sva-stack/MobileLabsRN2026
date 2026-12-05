export type NewsStatus = "Опубліковано" | "Чернетка" | "На перевірці";

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  status: NewsStatus;
  imageUrl: string;
  text: string;
  createdAt: string;
};

export type UserStatus = "Активний" | "Заблокований";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: UserStatus;
};

export type SystemLogEvent =
  | "вхід"
  | "вихід"
  | "створення новини"
  | "редагування новини"
  | "видалення новини"
  | "зміна статусу користувача";

export type SystemLog = {
  id: string;
  timestamp: string;
  actor: string;
  event: SystemLogEvent;
  description: string;
};

const newsCategories = ["Політика", "Економіка", "Технології", "Спорт", "Культура"];
const newsStatuses: NewsStatus[] = ["Опубліковано", "Чернетка", "На перевірці"];

export const newsItems: NewsItem[] = Array.from({ length: 50 }, (_, index) => {
  const number = index + 1;
  const category = newsCategories[index % newsCategories.length];
  return {
    id: `news-${String(number).padStart(3, "0")}`,
    title: `Тестова новина ${number}: події категорії «${category}»`,
    category,
    status: newsStatuses[index % newsStatuses.length],
    imageUrl: `https://picsum.photos/seed/news-${String(number).padStart(3, "0")}/800/450`,
    text: `Тестовий текст новини ${number}. Матеріал підготовлено для локального наповнення адмінпанелі.`,
    createdAt: `2026-01-${String((index % 28) + 1).padStart(2, "0")}T09:00:00.000Z`,
  };
});

const userRoles = ["Адміністратор", "Редактор", "Автор", "Модератор"];

export const adminUsers: AdminUser[] = Array.from({ length: 50 }, (_, index) => {
  const number = index + 1;
  return {
    id: `user-${String(number).padStart(3, "0")}`,
    name: `Тестовий користувач ${number}`,
    email: `user${String(number).padStart(3, "0")}@news.local`,
    role: userRoles[index % userRoles.length],
    status: index % 5 === 4 ? "Заблокований" : "Активний",
  };
});

const logEvents: SystemLogEvent[] = [
  "вхід",
  "вихід",
  "створення новини",
  "редагування новини",
  "видалення новини",
  "зміна статусу користувача",
];

export const systemLogs: SystemLog[] = Array.from({ length: 50 }, (_, index) => {
  const number = index + 1;
  const event = logEvents[index % logEvents.length];
  return {
    id: `log-${String(number).padStart(3, "0")}`,
    timestamp: `2026-02-${String((index % 28) + 1).padStart(2, "0")}T${String(8 + (index % 12)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")}:00.000Z`,
    actor: `admin${String((index % 5) + 1).padStart(2, "0")}@news.local`,
    event,
    description: `Тестовий запис ${number}: подія «${event}».`,
  };
});
