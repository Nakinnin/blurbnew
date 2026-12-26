import type { Log, User, Work } from "./types";

/** ยังไม่โชว์คะแนนเฉลี่ยจนกว่าจะมีคนให้คะแนนครบจำนวนนี้ */
export const MIN_RATINGS = 3;

export const newestFirst = (a: Log, b: Log) =>
  (b.date ?? "").localeCompare(a.date ?? "") || b.createdAt - a.createdAt;

/** คะแนนปัจจุบันคือคะแนนที่ให้ล่าสุด หนึ่งค่าต่อคนต่อผลงาน */
export function currentRating(logs: Log[], userId: string, workId: string): number | null {
  const rated = logs.filter((l) => l.userId === userId && l.workId === workId && l.rating !== null);
  return rated.sort(newestFirst)[0]?.rating ?? null;
}

/** ค่าเฉลี่ยนับคนละหนึ่งเสียง แม้อ่านหลายรอบ */
export function averageRating(logs: Log[], workId: string) {
  const people = [...new Set(logs.filter((l) => l.workId === workId).map((l) => l.userId))];
  const values = people.map((id) => currentRating(logs, id, workId)).filter((v): v is number => v !== null);
  const sum = values.reduce((a, b) => a + b, 0);
  return { count: values.length, average: values.length >= MIN_RATINGS ? sum / values.length : null };
}

const normalize = (s: string) => s.normalize("NFC").toLowerCase().replace(/\s+/g, "");

export const matchWork = (w: Work, q: string) =>
  [w.title, w.altTitle, w.author, w.translator].some((s) => s && normalize(s).includes(normalize(q)));

export const matchUser = (u: User, q: string) =>
  normalize(u.name).includes(normalize(q)) || u.id.includes(normalize(q).replace(/^@/, ""));

const MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const MONTHS_FULL = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

export function shortDate(date: string | null) {
  if (!date) return "ไม่ระบุวันที่";
  const [, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

export function monthTitle(date: string | null) {
  if (!date) return "ไม่ระบุวันที่";
  const [y, m] = date.split("-").map(Number);
  return `${MONTHS_FULL[m - 1]} ${y + 543}`;
}

export function today() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}
