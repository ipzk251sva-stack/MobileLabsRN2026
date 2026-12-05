import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { newsItems as initialNewsItems, type NewsItem } from "../data/adminData";
import { useLogs } from "./LogContext";

type NewsContextValue = {
  newsItems: NewsItem[];
  createNews: (news: Omit<NewsItem, "id" | "createdAt">) => string;
  updateNews: (id: string, news: Omit<NewsItem, "id" | "createdAt">) => void;
  deleteNews: (id: string) => void;
};

const NewsContext = createContext<NewsContextValue | undefined>(undefined);

export function NewsProvider({ children }: { children: ReactNode }) {
  const [newsItems, setNewsItems] = useState(initialNewsItems);
  const { addLog } = useLogs();
  const value = useMemo<NewsContextValue>(() => ({
    newsItems,
    createNews: (news) => {
      const id = `news-${Date.now()}`;
      setNewsItems((current) => [{ ...news, id, createdAt: new Date().toISOString() }, ...current]);
      addLog({ actor: "admin@news.local", event: "створення новини", description: `Створено новину «${news.title}» (${id}).` });
      return id;
    },
    updateNews: (id, updatedNews) => {
      const existing = newsItems.find((item) => item.id === id);
      if (!existing) return;
      setNewsItems((current) => current.map((item) => item.id === id ? { ...item, ...updatedNews } : item));
      addLog({ actor: "admin@news.local", event: "редагування новини", description: `Відредаговано новину «${updatedNews.title}» (${id}).` });
    },
    deleteNews: (id) => {
      const existing = newsItems.find((item) => item.id === id);
      if (!existing) return;
      setNewsItems((current) => current.filter((item) => item.id !== id));
      addLog({ actor: "admin@news.local", event: "видалення новини", description: `Видалено новину «${existing.title}» (${id}).` });
    },
  }), [newsItems, addLog]);

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) throw new Error("useNews must be used within NewsProvider");
  return context;
}
