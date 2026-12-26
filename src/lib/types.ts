export type WorkKind = "book" | "manga" | "lightnovel" | "webnovel";
export type Motif = "sun" | "waves" | "window" | "moon" | "hills" | "petals" | "stripes" | "steps";

export type Work = {
  id: string;
  title: string;
  altTitle?: string;
  author: string;
  translator?: string;
  kind: WorkKind;
  /** ใช้คำนวณความหนาของสันหนังสือ */
  pages: number;
  serial?: "ongoing" | "complete";
  about: string;
  /** สีพื้น, สีลาย, สีตัวอักษร */
  colors: [string, string, string];
  motif: Motif;
};

export type User = { id: string; name: string; bio: string; favorites: string[]; color: string };

export type LogStatus = "reading" | "finished" | "dnf";

/** หนึ่งรอบการอ่าน อ่านซ้ำได้หลายรอบ */
export type Log = {
  id: string;
  userId: string;
  workId: string;
  status: LogStatus;
  /** YYYY-MM-DD ไม่บังคับ */
  date: string | null;
  rating: number | null;
  review: string;
  spoiler: boolean;
  /** ใช้เรียงลำดับ */
  createdAt: number;
};

export type BookList = { id: string; userId: string; title: string; about: string; workIds: string[] };
