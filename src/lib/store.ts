"use client";

import { useSyncExternalStore } from "react";
import { getWork, ME, myInitialLogs, seedLogs } from "./data";
import type { Log } from "./types";

/** สิ่งที่ผู้ใช้ทำเอง เก็บใน localStorage ของเครื่องนี้ จนกว่าจะต่อฐานข้อมูลจริง */
type State = { logs: Log[]; want: string[]; follows: string[]; likes: string[] };

const KEY = "reading-diary-demo-v1";
const initial: State = {
  logs: myInitialLogs,
  want: ["drawer-sea", "no-tuesday"],
  follows: ["mint", "phum", "praew"],
  likes: [],
};

let state = initial;
let loaded = false;
const listeners = new Set<() => void>();

const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === "string");
const isLog = (v: unknown): v is Log => {
  const l = v as Log | null;
  return (
    !!l && typeof l === "object" && typeof l.id === "string" && !!getWork(l.workId) && l.userId === ME &&
    ["reading", "finished", "dnf"].includes(l.status) && typeof l.review === "string" &&
    (l.rating === null || typeof l.rating === "number") && (l.date === null || typeof l.date === "string")
  );
};

function parse(raw: string | null): State {
  if (!raw) return initial;
  try {
    const s = JSON.parse(raw);
    if (Array.isArray(s?.logs) && isStrings(s.want) && isStrings(s.follows) && isStrings(s.likes)) {
      return { logs: s.logs.filter(isLog), want: s.want.filter(getWork), follows: s.follows, likes: s.likes };
    }
  } catch {
    // ข้อมูลเสีย ให้เริ่มจากข้อมูลตัวอย่าง
  }
  return initial;
}

function read(): State {
  if (!loaded) {
    loaded = true;
    try {
      state = parse(localStorage.getItem(KEY));
    } catch {
      // เบราว์เซอร์ปิดการเก็บข้อมูล ใช้ได้จนกว่าจะปิดหน้า
    }
  }
  return state;
}

function set(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // เหมือนด้านบน
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    state = parse(e.newValue);
    fn();
  };
  listeners.add(fn);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export const useStore = () => useSyncExternalStore(subscribe, read, () => initial);

/** บันทึกของทุกคนรวมของผู้ใช้ */
export const allLogs = (s: State) => [...s.logs, ...seedLogs];

const toggle = (items: string[], id: string) => (items.includes(id) ? items.filter((x) => x !== id) : [...items, id]);

export const actions = {
  toggleWant: (id: string) => set({ ...read(), want: toggle(read().want, id) }),
  toggleFollow: (id: string) => set({ ...read(), follows: toggle(read().follows, id) }),
  toggleLike: (id: string) => set({ ...read(), likes: toggle(read().likes, id) }),
  /** เพิ่มหรือแก้ไข การแก้ไขไม่สร้างรายการใหม่ใน feed */
  saveLog(log: Log) {
    const s = read();
    const exists = s.logs.some((l) => l.id === log.id);
    set({
      ...s,
      logs: exists ? s.logs.map((l) => (l.id === log.id ? log : l)) : [log, ...s.logs],
      want: s.want.filter((id) => id !== log.workId),
    });
  },
  deleteLog: (id: string) => set({ ...read(), logs: read().logs.filter((l) => l.id !== id) }),
  reset: () => set(initial),
};
