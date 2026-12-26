"use client";

import { useEffect, useRef, useState } from "react";
import { getWork, ME, works } from "@/lib/data";
import { matchWork, today } from "@/lib/logic";
import { actions, useStore } from "@/lib/store";
import type { LogStatus } from "@/lib/types";
import { Cover } from "./Cover";
import { Icon } from "./Icon";
import { StarInput } from "./Stars";
import { useUi, type SheetTarget } from "./Ui";

const STATUS: [LogStatus, string][] = [["finished", "อ่านจบ"], ["reading", "กำลังอ่าน"], ["dnf", "อ่านไม่จบ"]];

export function LogSheet({ target, onClose }: { target: SheetTarget; onClose: () => void }) {
  const store = useStore();
  const { toast } = useUi();
  const dialog = useRef<HTMLDialogElement>(null);
  // ถ้ามีรอบที่กำลังอ่านอยู่ ให้บันทึกต่อรอบเดิม พร้อมข้อความที่เคยเขียนไว้
  const openRound = (id?: string | null) => store.logs.find((l) => l.workId === id && l.status === "reading");
  const start = target.log ?? openRound(target.workId);
  const [workId, setWorkId] = useState(target.log?.workId ?? target.workId ?? null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<LogStatus>(target.log?.status ?? "finished");
  const [date, setDate] = useState(target.log ? (target.log.date ?? "") : today());
  const [rating, setRating] = useState<number | null>(start?.rating ?? null);
  const [review, setReview] = useState(start?.review ?? "");
  const [spoiler, setSpoiler] = useState(start?.spoiler ?? false);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  const work = workId ? getWork(workId) : undefined;
  const editing = target.log ?? openRound(workId);
  const rounds = store.logs.filter((l) => l.workId === workId && l.id !== editing?.id).length;

  function choose(id: string) {
    const round = openRound(id);
    setWorkId(id);
    setRating(round?.rating ?? null);
    setReview(round?.review ?? "");
    setSpoiler(round?.spoiler ?? false);
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!work) return;
    const now = Date.now();
    actions.saveLog({
      id: editing?.id ?? `m-${now}`,
      userId: ME,
      workId: work.id,
      status,
      date: date || null,
      rating,
      review: review.trim(),
      spoiler: spoiler && review.trim() !== "",
      createdAt: editing?.createdAt ?? now,
    });
    toast({ text: "บันทึกแล้ว" });
    onClose();
  }

  function remove() {
    const log = target.log;
    if (!log) return;
    actions.deleteLog(log.id);
    toast({ text: "ลบบันทึกแล้ว", undo: () => actions.saveLog(log) });
    onClose();
  }

  const results = works.filter((w) => matchWork(w, query));

  return (
    <dialog ref={dialog} className="sheet" onClose={onClose} aria-labelledby="sheet-title">
      <header className="sheet-head">
        <h2 id="sheet-title">{target.log ? "แก้ไขบันทึก" : work ? "บันทึกการอ่าน" : "อ่านเล่มไหน"}</h2>
        <button className="icon-button" onClick={onClose} aria-label="ปิด"><Icon name="close" /></button>
      </header>

      {!work ? (
        <div className="sheet-body">
          <input className="field" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ชื่อเรื่องหรือผู้เขียน" aria-label="ค้นหาหนังสือที่จะบันทึก" />
          <ul className="pick-list">
            {results.map((w) => (
              <li key={w.id}>
                <button onClick={() => choose(w.id)}>
                  <Cover work={w} />
                  <span><span className="title">{w.title}</span><span className="meta">{w.author}</span></span>
                </button>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="empty">ไม่พบเล่มนี้ในข้อมูลตัวอย่าง ลองคำที่สั้นลง</p>}
        </div>
      ) : (
        <form className="sheet-form" onSubmit={save}>
          <div className="sheet-body">
            <div className="sheet-work">
              <Cover work={work} />
              <div>
                <p className="title">{work.title}</p>
                <p className="meta">{work.author}</p>
                {rounds > 0 && <p className="meta">เคยบันทึกไว้แล้ว {rounds} รอบ</p>}
                {!target.log && !target.workId && <button type="button" className="text-button" onClick={() => setWorkId(null)}>เปลี่ยนเล่ม</button>}
              </div>
            </div>
            <fieldset className="segments">
              <legend className="sr-only">สถานะ</legend>
              {STATUS.map(([value, text]) => (
                <label key={value}>
                  <input type="radio" name="status" checked={status === value} onChange={() => setStatus(value)} />
                  <span>{text}</span>
                </label>
              ))}
            </fieldset>
            <StarInput value={rating} onChange={setRating} />
            <label className="label">
              <span>{status === "reading" ? "วันที่เริ่มอ่าน" : "วันที่"} <span className="hint">ไม่บังคับ</span></span>
              <input className="field" type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label className="label">
              <span>รีวิว <span className="hint">ไม่บังคับ</span></span>
              <textarea className="field" rows={4} value={review} onChange={(e) => setReview(e.target.value)} placeholder="เล่มนี้ทิ้งอะไรไว้กับคุณ" />
            </label>
            <label className="check">
              <input type="checkbox" checked={spoiler} onChange={(e) => setSpoiler(e.target.checked)} />
              รีวิวนี้มีสปอยล์
            </label>
          </div>
          <footer className="sheet-foot">
            {target.log && <button type="button" className="button quiet" onClick={remove}>ลบ</button>}
            <button className="button primary">บันทึก</button>
          </footer>
        </form>
      )}
    </dialog>
  );
}
