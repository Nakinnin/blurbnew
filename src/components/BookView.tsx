"use client";

import { KIND_LABEL, lists, ME } from "@/lib/data";
import { averageRating, currentRating, MIN_RATINGS, newestFirst } from "@/lib/logic";
import { allLogs, useStore } from "@/lib/store";
import type { Work } from "@/lib/types";
import { BackButton } from "./BackButton";
import { Cover } from "./Cover";
import { ListCard, LogItem, WantButton } from "./Parts";
import { Stars } from "./Stars";
import { useUi } from "./Ui";

export function BookView({ work }: { work: Work }) {
  const store = useStore();
  const { openLog } = useUi();
  const logs = allLogs(store);
  const { count, average } = averageRating(logs, work.id);
  const mine = currentRating(logs, ME, work.id);
  const entries = logs.filter((l) => l.workId === work.id).sort(newestFirst);
  const myLogs = entries.filter((l) => l.userId === ME);
  const others = entries.filter((l) => l.userId !== ME && l.review);
  const inLists = lists.filter((l) => l.workIds.includes(work.id));

  return (
    <>
      <header className="book-head" style={{ background: work.colors[0], color: work.colors[2] }}>
        <BackButton />
        <Cover work={work} />
      </header>
      <h1 className="book-title">{work.title}</h1>
      {work.altTitle && <p className="meta">{work.altTitle}</p>}
      <p>{work.author}{work.translator && ` แปลโดย ${work.translator}`}</p>
      <p className="meta">{KIND_LABEL[work.kind]}{work.serial && (work.serial === "ongoing" ? " (กำลังลง)" : " (จบแล้ว)")}</p>
      <div className="book-actions">
        <button className="button primary" onClick={() => openLog({ workId: work.id })}>{myLogs.length ? "บันทึกอีกรอบ" : "บันทึกการอ่าน"}</button>
        <WantButton workId={work.id} wide />
      </div>
      <dl className="scores">
        <div><dt>จากนักอ่าน {count} คน</dt><dd>{average === null ? <span className="meta">โชว์เมื่อครบ {MIN_RATINGS} คน</span> : <><b>{average.toFixed(1)}</b><Stars value={Math.round(average * 2) / 2} /></>}</dd></div>
        <div><dt>คะแนนของคุณ</dt><dd>{mine === null ? <span className="meta">ยังไม่ได้ให้</span> : <><b>{mine}</b><Stars value={mine} /></>}</dd></div>
      </dl>
      <p className="about">{work.about}</p>
      {myLogs.length > 0 && <section><h2>บันทึกของคุณ</h2>{myLogs.map((l) => <LogItem key={l.id} log={l} showWork={false} />)}</section>}
      <section>
        <h2>รีวิว</h2>
        {others.length ? others.map((l) => <LogItem key={l.id} log={l} showWork={false} />) : <p className="empty">ยังไม่มีรีวิวจากคนอื่น เขียนเป็นคนแรกได้ตอนบันทึก</p>}
      </section>
      {inLists.length > 0 && <section><h2>อยู่ในลิสต์</h2><div className="list-cards">{inLists.map((l) => <ListCard key={l.id} list={l} />)}</div></section>}
    </>
  );
}
