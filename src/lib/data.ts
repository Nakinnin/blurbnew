// ข้อมูลตัวอย่างทั้งหมด: หนังสือ คน และรีวิวเป็นเรื่องแต่ง
import type { BookList, Log, LogStatus, User, Work, WorkKind } from "./types";

export const ME = "me";

export const KIND_LABEL: Record<WorkKind, string> = {
  book: "หนังสือ",
  manga: "มังงะ",
  lightnovel: "ไลท์โนเวล",
  webnovel: "นิยายออนไลน์",
};

export const works: Work[] = [
  { id: "last-rain", title: "สถานีปลายฝน", altTitle: "Last Rain Station", author: "นลิน วารี", kind: "book", pages: 312, colors: ["#1F4E5F", "#8FD3D1", "#F4FBFA"], motif: "waves", about: "นายสถานีคนสุดท้ายของเมืองที่ฝนไม่เคยหยุด เก็บร่มที่ผู้โดยสารลืมไว้ แล้วเริ่มตามหาเจ้าของทีละคัน" },
  { id: "house-zero", title: "บ้านเลขที่ศูนย์", altTitle: "House Number Zero", author: "ธาม อัครา", kind: "book", pages: 268, colors: ["#B8322A", "#F6B8A2", "#FFF6F1"], motif: "window", about: "พี่น้องสามคนกลับมาแบ่งมรดกในบ้านที่ไม่มีอยู่บนแผนที่ และพบว่าห้องหนึ่งเพิ่มขึ้นมาทุกคืน" },
  { id: "time-repair", title: "ร้านซ่อมเวลาของยายละม่อม", author: "ปุณณ์ ศิลา", kind: "book", pages: 224, colors: ["#F2C14E", "#D1495B", "#3A1730"], motif: "sun", about: "ร้านซ่อมนาฬิกาท้ายตลาดรับซ่อมช่วงเวลาที่ลูกค้าอยากได้คืน แต่คิดค่าบริการเป็นความทรงจำ" },
  { id: "seventh-whale", title: "จดหมายถึงปลาวาฬตัวที่เจ็ด", altTitle: "Letters to the Seventh Whale", author: "อิงฟ้า ชลธี", kind: "book", pages: 196, colors: ["#27408B", "#F7A6B8", "#FFFFFF"], motif: "moon", about: "นักวิจัยเสียงใต้ทะเลเขียนจดหมายถึงวาฬที่ไม่มีใครเชื่อว่ามีอยู่จริง ตลอดฤดูมรสุมหนึ่ง" },
  { id: "no-tuesday", title: "เมืองที่ไม่มีวันอังคาร", altTitle: "The City Without Tuesdays", author: "กวิน เรืองรอง", kind: "book", pages: 348, colors: ["#E8E4F0", "#6B4FA0", "#2B1B3D"], motif: "steps", about: "ทุกคนในเมืองข้ามจากวันจันทร์ไปวันพุธโดยไม่สงสัย ยกเว้นเสมียนทะเบียนคนหนึ่ง" },
  { id: "strangers-curry", title: "ตำรับแกงของคนแปลกหน้า", author: "มาลี พริกไทย", kind: "book", pages: 240, colors: ["#D9622B", "#FFD27D", "#FFF9EC"], motif: "petals", about: "ความเรียงว่าด้วยสูตรแกงที่ผู้เขียนขอมาจากคนนั่งข้างๆ บนรถไฟ รถทัวร์ และห้องรอตรวจ" },
  { id: "slow-walk", title: "เดินช้าในเมืองเร็ว", author: "ฌาน ทางเท้า", kind: "book", pages: 176, colors: ["#5C7F67", "#DCEBC4", "#FFFFFF"], motif: "hills", about: "บันทึกการเดินข้ามเมืองวันละหนึ่งเส้นทาง พร้อมข้อสังเกตเรื่องร่มไม้ ม้านั่ง และหมาเจ้าถิ่น" },
  { id: "winter-maps", title: "ฤดูหนาวของคนทำแผนที่", altTitle: "The Cartographer's Winter", author: "Elin Marrow", translator: "ศศิ แปลเมฆ", kind: "book", pages: 416, colors: ["#C9DDE8", "#2D5D7B", "#14303F"], motif: "hills", about: "คนทำแผนที่ติดอยู่ในหมู่บ้านที่ภูมิประเทศเปลี่ยนทุกครั้งที่หิมะตก นิยายแปล" },
  { id: "drawer-sea", title: "ทะเลในลิ้นชัก", altTitle: "A Sea in the Drawer", author: "นลิน วารี", kind: "book", pages: 152, colors: ["#0F7C7C", "#FFCB69", "#FFFFFF"], motif: "waves", about: "รวมเรื่องสั้นเก้าเรื่องเกี่ยวกับของที่เราเก็บไว้โดยไม่รู้ว่าเก็บไว้ทำไม" },
  { id: "astro-club-1", title: "ชมรมดาราศาสตร์หลังเลิกเรียน เล่ม 1", author: "โฮชิโนะ มิโอะ", translator: "ดาริน ก.", kind: "manga", pages: 192, colors: ["#1B2A5C", "#FFD84D", "#FFFFFF"], motif: "moon", about: "ชมรมที่มีสมาชิกสองคนกับกล้องดูดาวหนึ่งตัวที่พัง ต้องหาดาวหางให้เจอก่อนโรงเรียนยุบชมรม" },
  { id: "astro-club-2", title: "ชมรมดาราศาสตร์หลังเลิกเรียน เล่ม 2", author: "โฮชิโนะ มิโอะ", translator: "ดาริน ก.", kind: "manga", pages: 200, colors: ["#5B2A86", "#FF9FB2", "#FFFFFF"], motif: "sun", about: "ค่ายดูดาวฤดูร้อน ฝนตกทุกคืน และสมาชิกคนที่สามที่ไม่ชอบท้องฟ้า" },
  { id: "sword-courier", title: "นักดาบส่งพัสดุ เล่ม 1", author: "คุโรดะ เท็ตสึ", kind: "manga", pages: 208, colors: ["#F4F4F4", "#D7263D", "#1A1423"], motif: "stripes", about: "อดีตนักดาบรับงานส่งของในเมืองใหญ่ ทุกพัสดุมีคนอยากแย่ง และทุกบ้านมีหมาดุ" },
  { id: "tower-librarian", title: "เกิดใหม่เป็นบรรณารักษ์หอคอยร้าง เล่ม 1", author: "อาโออิ ชิโอริ", kind: "lightnovel", pages: 288, colors: ["#7A3E9D", "#F9E07F", "#FFFFFF"], motif: "steps", about: "เธอได้พรวิเศษแค่ข้อเดียว คือรู้ว่าหนังสือเล่มไหนวางผิดชั้น และหอคอยนี้วางผิดทุกเล่ม" },
  { id: "five-am-bakery", title: "แม่มดกับร้านขนมปังตีห้า เล่ม 1", author: "มินาเสะ ยู", kind: "lightnovel", pages: 256, colors: ["#F7B2A0", "#7D3C2B", "#3B1710"], motif: "petals", about: "แม่มดที่ตื่นเช้าไม่ไหวต้องเปิดร้านขนมปังให้ทันลูกค้าคนแรก ซึ่งเป็นคนปราบแม่มด" },
  { id: "heart-lease", title: "สัญญาเช่าหัวใจสิบสองเดือน", author: "ลมหนาว", kind: "webnovel", pages: 380, serial: "ongoing", colors: ["#E4577A", "#FFE1E8", "#FFFFFF"], motif: "stripes", about: "เขาเช่าห้องข้างบน เธอเป็นเจ้าของตึก สัญญามีข้อห้ามสิบสองข้อ และเดือนแรกก็ผิดไปแล้วสาม" },
  { id: "raft-moon", title: "ใต้เงาจันทร์เรือนแพ", author: "ขวัญริมน้ำ", kind: "webnovel", pages: 440, serial: "complete", colors: ["#16423C", "#F1D99B", "#FFFFFF"], motif: "moon", about: "คดีเก่าของคุ้งน้ำถูกรื้อขึ้นมา เมื่อเรือนแพที่จมไปยี่สิบปีลอยกลับมาจอดที่เดิม" },
];

export const users: User[] = [
  { id: ME, name: "นักอ่านทดลอง", bio: "โปรไฟล์ตัวอย่างของคุณ", favorites: ["last-rain", "astro-club-1", "slow-walk", "five-am-bakery"], color: "#FFB21A" },
  { id: "mint", name: "มินท์", bio: "อ่านนิยายก่อนนอน แล้วไม่ได้นอน", favorites: ["house-zero", "last-rain", "seventh-whale", "raft-moon"], color: "#8FD3D1" },
  { id: "phum", name: "ภูมิ", bio: "มังงะเป็นหลัก อย่างอื่นตามเพื่อน", favorites: ["sword-courier", "astro-club-1", "astro-club-2", "tower-librarian"], color: "#F7A6B8" },
  { id: "praew", name: "แพรว", bio: "ชอบเล่มบางๆ ที่คิดต่อได้นาน", favorites: ["drawer-sea", "slow-walk", "seventh-whale", "strangers-curry"], color: "#DCEBC4" },
  { id: "tonnam", name: "ต้นน้ำ", bio: "งานแปลกับแฟนตาซี อ่านไม่จบก็บอกว่าไม่จบ", favorites: ["winter-maps", "no-tuesday", "tower-librarian", "time-repair"], color: "#C9B6F2" },
  { id: "oat", name: "โอ๊ต", bio: "ติดนิยายออนไลน์ รอตอนใหม่ทุกคืนวันศุกร์", favorites: ["heart-lease", "raft-moon", "five-am-bakery", "house-zero"], color: "#FFD27D" },
];

type Extra = { status?: LogStatus; review?: string; spoiler?: boolean };
const log = (userId: string, workId: string, date: string, rating: number | null, extra: Extra = {}): Log => ({
  id: `s-${userId}-${workId}-${date}`,
  userId,
  workId,
  status: extra.status ?? "finished",
  date,
  rating,
  review: extra.review ?? "",
  spoiler: extra.spoiler ?? false,
  createdAt: Date.parse(`${date}T12:00:00Z`),
});

export const seedLogs: Log[] = [
  log("mint", "last-rain", "2026-12-24", 4.5, { review: "ตอนที่เขาคืนร่มคันที่สามแล้วเจ้าของจำไม่ได้ว่าเคยมี ต้องวางหนังสือลงก่อน เล่มนี้เงียบมากแต่ไม่น่าเบื่อเลย" }),
  log("phum", "sword-courier", "2026-12-23", 4, { review: "ฉากส่งของชั้น 14 แบบลิฟต์เสียคือสุดยอด หมาดุกว่าตัวร้ายอีก" }),
  log("praew", "drawer-sea", "2026-12-22", 5, { review: "เรื่องที่สี่สั้นแค่หกหน้า อ่านซ้ำไปสามรอบ" }),
  log("tonnam", "winter-maps", "2026-12-21", null, { status: "dnf", review: "ภาษาแปลสวย แต่ช่วงกลางเดินวนอยู่ในหิมะนานไปสำหรับเราตอนนี้ อาจกลับมาใหม่หน้าหนาวหน้า" }),
  log("oat", "raft-moon", "2026-12-20", 4.5, { spoiler: true, review: "คนที่ผูกแพกลับมาไว้ที่เดิมคือยายเอง! ย้อนไปอ่านบทแรกแล้วมีบอกใบ้ไว้หมด" }),
  log("mint", "house-zero", "2026-12-17", 4, { review: "อ่านตอนกลางคืนคนเดียวไม่แนะนำ แต่ก็ทำไปแล้ว" }),
  log("phum", "astro-club-2", "2026-12-15", 4.5),
  log("praew", "slow-walk", "2026-12-13", 4, { review: "อ่านจบแล้วลงรถก่อนถึงบ้านสองป้าย" }),
  log("oat", "five-am-bakery", "2026-12-11", 3.5, { review: "น่ารัก อ่านแล้วหิว เนื้อเรื่องยังไม่ไปไหนมากแต่ให้อภัยเพราะครัวซองต์" }),
  log("tonnam", "tower-librarian", "2026-12-09", 4, { review: "ระบบเวทมนตร์คือการจัดหมวดหนังสือ ใครคิดเนี่ย" }),
  log("phum", "astro-club-1", "2026-12-06", 5, { review: "กล้องพังแต่ไม่มีใครยอมทิ้ง เข้าใจเลย" }),
  log("mint", "seventh-whale", "2026-12-04", 4.5, { review: "จดหมายฉบับวันที่ฝนตกหนักที่สุดคือเหตุผลที่ควรอ่าน" }),
  log("tonnam", "no-tuesday", "2026-12-01", 3.5, { review: "ไอเดียดีมาก ตอนจบรีบไปนิด" }),
  log("oat", "house-zero", "2026-11-28", 5, { review: "ห้องที่เพิ่มขึ้นมาคืนสุดท้าย ขนลุกจริง" }),
  log("praew", "strangers-curry", "2026-11-24", 4.5, { review: "ไม่ใช่ตำราอาหาร แต่ทำแกงตามได้หนึ่งหม้อ" }),
  log("mint", "raft-moon", "2026-11-19", 4),
  log("praew", "last-rain", "2026-11-15", 4),
  log("oat", "last-rain", "2026-11-10", 3.5, { review: "สวยแต่ช้า เหมาะกับวันที่ฝนตกจริงๆ" }),
  log("phum", "tower-librarian", "2026-11-07", 4.5),
  log("tonnam", "time-repair", "2026-11-03", 4, { review: "ราคาที่ต้องจ่ายในบทสุดท้ายแพงกว่าที่คิด" }),
  log("praew", "seventh-whale", "2026-10-28", 5),
  log("tonnam", "house-zero", "2026-10-20", 3.5),
  log("oat", "tower-librarian", "2026-10-12", 4),
];

/** บันทึกตั้งต้นของผู้ใช้ เพื่อให้เห็นหน้าตาของไดอารี่ที่มีเนื้อหา */
export const myInitialLogs: Log[] = [
  log(ME, "astro-club-1", "2026-12-19", 4.5, { review: "อยากมีชมรมแบบนี้ตอนเรียน" }),
  log(ME, "slow-walk", "2026-12-08", 4),
  log(ME, "five-am-bakery", "2026-11-22", 4, { review: "อ่านจบตอนตีห้าพอดี" }),
  log(ME, "last-rain", "2026-11-05", 5, { review: "รอบนี้อ่านช้าลงและชอบมากขึ้น" }),
  log(ME, "last-rain", "2026-07-14", 4),
];

export const lists: BookList[] = [
  { id: "rainy-days", userId: "mint", title: "อ่านตอนฝนตก", about: "เล่มที่เสียงฝนข้างนอกช่วยให้ดีขึ้น", workIds: ["last-rain", "seventh-whale", "drawer-sea", "raft-moon"] },
  { id: "one-sitting", userId: "praew", title: "จบในบ่ายเดียว", about: "บางพอจะอ่านจบก่อนกาแฟหมดแก้วที่สอง", workIds: ["drawer-sea", "slow-walk", "seventh-whale", "time-repair", "astro-club-1"] },
  { id: "manga-gateway", userId: "phum", title: "ให้คนที่ไม่เคยอ่านมังงะ", about: "เริ่มจากเล่มแรก แล้วจะถามหาเล่มสองเอง", workIds: ["astro-club-1", "sword-courier", "astro-club-2"] },
  { id: "strange-places", userId: "tonnam", title: "สถานที่ที่ไม่มีบนแผนที่", about: "บ้าน เมือง หอคอย และหมู่บ้านที่ไม่ควรมีอยู่", workIds: ["house-zero", "no-tuesday", "winter-maps", "tower-librarian"] },
  { id: "keep-warm", userId: ME, title: "เก็บไว้อ่านซ้ำ", about: "เล่มที่รู้ว่าจะกลับมาหาอีก", workIds: ["last-rain", "astro-club-1", "five-am-bakery"] },
];

export const getWork = (id: string) => works.find((w) => w.id === id);
export const getUser = (id: string) => users.find((u) => u.id === id);
export const getList = (id: string) => lists.find((l) => l.id === id);
