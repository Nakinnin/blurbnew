"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Log } from "@/lib/types";
import { LogSheet } from "./LogSheet";

export type SheetTarget = { workId?: string; log?: Log };
type Toast = { text: string; undo?: () => void };
type Ui = { openLog: (t?: SheetTarget) => void; toast: (t: Toast) => void };

const Context = createContext<Ui>({ openLog: () => {}, toast: () => {} });
export const useUi = () => useContext(Context);

export function UiProvider({ children }: { children: React.ReactNode }) {
  const [target, setTarget] = useState<SheetTarget | null>(null);
  const [message, setMessage] = useState<Toast | null>(null);
  const openLog = useCallback((t: SheetTarget = {}) => setTarget(t), []);
  const close = useCallback(() => setTarget(null), []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), message.undo ? 7000 : 3000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <Context.Provider value={{ openLog, toast: setMessage }}>
      {children}
      {target && <LogSheet target={target} onClose={close} />}
      <div className="toast-region" role="status">
        {message && (
          <div className="toast">
            {message.text}
            {message.undo && <button onClick={() => { message.undo?.(); setMessage(null); }}>เลิกทำ</button>}
          </div>
        )}
      </div>
    </Context.Provider>
  );
}
