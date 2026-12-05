import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { adminUsers as initialUsers, type AdminUser, type UserStatus } from "../data/adminData";
import { useLogs } from "./LogContext";

type UserContextValue = {
  users: AdminUser[];
  toggleUserStatus: (id: string) => void;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState(initialUsers);
  const { addLog } = useLogs();
  const value = useMemo(() => ({
    users,
    toggleUserStatus: (id: string) => {
      const target = users.find((user) => user.id === id);
      if (!target) return;
      const status: UserStatus = target.status === "Активний" ? "Заблокований" : "Активний";
      setUsers((current) => current.map((user) => user.id === id ? { ...user, status } : user));
      addLog({ actor: "admin@news.local", event: "зміна статусу користувача", description: `Статус користувача ${target.email} змінено на «${status}».` });
    },
  }), [users, addLog]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUsers() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUsers must be used within UserProvider");
  return context;
}
