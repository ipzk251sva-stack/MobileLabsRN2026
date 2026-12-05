import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { useLogs } from "./LogContext";

type AuthContextValue = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { addLog } = useLogs();
  const value = useMemo(() => ({
    isAuthenticated,
    login: () => {
      setIsAuthenticated(true);
      addLog({ actor: "admin@news.local", event: "вхід", description: "Адміністратор увійшов у систему." });
    },
    logout: () => {
      setIsAuthenticated(false);
      addLog({ actor: "admin@news.local", event: "вихід", description: "Адміністратор вийшов із системи." });
    },
  }), [isAuthenticated, addLog]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
