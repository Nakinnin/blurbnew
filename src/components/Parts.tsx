"use client";

import Link from "next/link";
import { useState } from "react";
import { getUser, getWork, ME } from "@/lib/data";
import { userHref } from "@/lib/href";
import { shortDate } from "@/lib/logic";
import { actions, useStore } from "@/lib/store";
import type { BookList, Log, User, Work } from "@/lib/types";
import { Cover } from "./Cover";
import { Icon } from "./Icon";
import { Stars } from "./Stars";
import { useUi } from "./Ui";

export function Avatar({ user }: { user: User }) {
  return <span className="avatar" style={{ background: user.color }} aria-hidden="true">{user.name.replace(/^[เแโใไ]/, "")[0]}</span>;
}

export function WantButton({ workId, wide = false }: { workId: string; wide?: boolean }) {
  const on = useStore().want.includes(workId);
  const { toast } = useUi();
  return (
    <button
      className={wide ? "button quiet" : "pill"}
      aria-pressed={on}
      onClick={() => {
        actions.toggleWant(workId);
        toast({ text: on ? "เอาออกจากอยากอ่านแล้ว" : "เก็บไว้ในอยากอ่านแล้ว" });
      }}
    >
      <Icon name="bookmark" filled={on} />อยากอ่าน
    </button>
  );
}

export function FollowButton({ user }: { user: User }) {
  const on = useStore().follows.includes(user.id);
  if (user.id === ME) return null;
  return (
    <button className={on ? "pill" : "pill strong"} onClick={() => actions.toggleFollow(user.id)} aria-label={`${on ? "เลิกติดตาม" : "ติดตาม"} ${user.name}`}>
      {on ? "กำลังติดตาม" : "ติดตาม"}
    </button>
  );
}

function ReviewText({ log }: { log: Log }) {
  const [shown, setShown] = useState(false);
  if (!log.review) return null;
  if (log.spoiler && !shown) {
    return <button className="spoiler" onClick={() => setShown(true)}>รีวิวนี้มีสปอยล์ แตะเพื่ออ่าน</button>;
  }
  return <p className="review">{log.review}</p>;
}

/** การ์ดกิจกรรม ใช้ทั้งใน feed (โชว์ปก) และหน้าหนังสือ (ไม่โชว์ปก) */
export function LogItem({ log, showWork = true }: { log: Log; showWork?: boolean }) {
  const { likes } = useStore();
  const { openLog } = useUi();
  const work = getWork(log.workId)!;
  const user = getUser(log.userId)!;
  const liked = likes.includes(log.id);
  const verb = { finished: "อ่านจบ", dnf: "อ่านไม่จบ", reading: "กำลังอ่าน" }[log.status];

  return (
    <article className={showWork ? "log with-cover" : "log"}>
      {showWork && <Link href={`/book/${work.id}`} className="log-cover"><Cover work={work} /></Link>}
      <div className="log-main">
        <p className="who">
          <Link href={userHref(user.id)}><Avatar user={user} /><b>{user.id === ME ? "คุณ" : user.name}</b></Link>
          <span className="meta">{verb} {shortDate(log.date)}</span>
        </p>
        {showWork && <h3 className="title"><Link href={`/book/${work.id}`}>{work.title}</Link></h3>}
        {log.rating !== null && <Stars value={log.rating} />}
        <ReviewText log={log} />
        <div className="log-actions">
          {user.id === ME ? (
            <button className="pill" onClick={() => openLog({ log })}>แก้ไข</button>
          ) : (
            <>
              {log.review && (
                <button className="pill" aria-pressed={liked} onClick={() => actions.toggleLike(log.id)}>
                  <Icon name="heart" filled={liked} />ถูกใจ
                </button>
              )}
              {showWork && <WantButton workId={work.id} />}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export function WorkGrid({ works }: { works: Work[] }) {
  return (
    <ul className="grid">
      {works.map((w) => (
        <li key={w.id}><Link href={`/book/${w.id}`}><Cover work={w} /><span className="grid-title">{w.title}</span></Link></li>
      ))}
    </ul>
  );
}

export function ListCard({ list }: { list: BookList }) {
  return (
    <Link href={`/list/${list.id}`} className="list-card">
      <span className="fan" aria-hidden="true">{list.workIds.slice(0, 4).map((id) => <Cover key={id} work={getWork(id)!} />)}</span>
      <span className="list-name">{list.title}</span>
      <span className="meta">{list.userId === ME ? "ลิสต์ของคุณ" : `โดย ${getUser(list.userId)!.name}`}, {list.workIds.length} เล่ม</span>
    </Link>
  );
}

export function Tabs<T extends string>({ items, value, onChange }: { items: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="tabs">
      {items.map(([id, text]) => <button key={id} aria-pressed={id === value} onClick={() => onChange(id)}>{text}</button>)}
    </div>
  );
}
