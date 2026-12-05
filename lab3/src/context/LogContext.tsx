import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { systemLogs as initialSystemLogs, type SystemLog, type SystemLogEvent } from "../data/adminData";

type AddLogInput = {
  actor: string;
  event: SystemLogEvent;
  description: string;
};

type LogContextValue = {
  logs: SystemLog[];
  addLog: (entry: AddLogInput) => void;
};

const LogContext = createContext<LogContextValue | undefined>(undefined);

export function LogProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState(initialSystemLogs);
  const addLog = useCallback((entry: AddLogInput) => {
    setLogs((current) => [{
      ...entry,
      id: `log-${Date.now()}-${current.length}`,
      timestamp: new Date().toISOString(),
    }, ...current]);
  }, []);
  const value = useMemo(() => ({ logs, addLog }), [logs, addLog]);

  return <LogContext.Provider value={value}>{children}</LogContext.Provider>;
}

export function useLogs() {
  const context = useContext(LogContext);
  if (!context) throw new Error("useLogs must be used within LogProvider");
  return context;
}
