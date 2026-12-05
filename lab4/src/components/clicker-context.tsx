import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

type Progress = { singles: number; doubles: number; hold: boolean; drag: boolean; left: boolean; right: boolean; resize: boolean };
type ClickerState = { score: number; progress: Progress; lastAction: 'double' | 'right' | null; record: (action: string, points?: number) => void; reset: () => void };
const initial: Progress = { singles: 0, doubles: 0, hold: false, drag: false, left: false, right: false, resize: false };
const Context = createContext<ClickerState | null>(null);

export function ClickerProvider({ children }: React.PropsWithChildren) {
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(initial);
  const [lastAction, setLastAction] = useState<'double' | 'right' | null>(null);
  const record = useCallback((action: string, points = 0) => {
    setScore((value) => value + points);
    setProgress((value) => {
      const next = { ...value };
      if (action === 'single') next.singles += 1;
      if (action === 'double') next.doubles += 1;
      if (action === 'hold') next.hold = true;
      if (action === 'drag') next.drag = true;
      if (action === 'left') next.left = true;
      if (action === 'right') next.right = true;
      if (action === 'resize') next.resize = true;
      return next;
    });
    setLastAction(action === 'double' || action === 'right' ? action : null);
  }, []);
  const reset = useCallback(() => { setScore(0); setProgress(initial); setLastAction(null); }, []);
  const value = useMemo(() => ({ score, progress, lastAction, record, reset }), [score, progress, lastAction, record, reset]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useClicker() {
  const value = useContext(Context);
  if (!value) throw new Error('useClicker must be used inside ClickerProvider');
  return value;
}
