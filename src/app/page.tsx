"use client";

import { useState } from "react";
import { FollowButton, ListCard, LogItem, Tabs, Avatar } from "@/components/Parts";
import { Shelf } from "@/components/Shelf";
import { lists, ME, users } from "@/lib/data";
import { userHref } from "@/lib/href";
import { newestFirst } from "@/lib/logic";
import { allLogs, useStore } from "@/lib/store";
import Link from "next/link";

export default function Home() {
  const store = useStore();
  const [tab, setTab] = useState<"following" | "explore">("following");
  const activity = allLogs(store).filter((l) => l.status !== "reading").sort(newestFirst);
  const following = activity.filter((l) => l.userId === ME || store.follows.includes(l.userId));
  const others = users.filter((u) => u.id !== ME);
  const elsewhere = activity.filter((l) => l.userId !== ME && !store.follows.includes(l.userId) && l.review);

  return (
    <>
      <h1 className="wordmark">BLURB</h1>
      <Tabs items={[["following", "กำลังติดตาม"], ["explore", "สำรวจ"]]} value={tab} onChange={setTab} />
      {tab === "following" ? (
        <>
          <section>
            <h2>เพิ่งวางกลับขึ้นชั้น</h2>
            <Shelf logs={following.slice(0, 12)} label="เล่มที่คุณและคนที่คุณติดตามเพิ่งอ่าน" />
          </section>
          <section>
            {following.slice(0, 20).map((l) => <LogItem key={l.id} log={l} />)}
            {store.follows.length === 0 && (
              <div className="empty"><p>คุณยังไม่ได้ติดตามใคร</p><button className="button primary" onClick={() => setTab("explore")}>หานักอ่าน</button></div>
            )}
          </section>
        </>
      ) : (
        <>
          <section><h2>ลิสต์จากนักอ่าน</h2><div className="list-cards">{lists.filter((l) => l.userId !== ME).map((l) => <ListCard key={l.id} list={l} />)}</div></section>
          <section>
            <h2>นักอ่าน</h2>
            <ul className="people">
              {others.map((u) => (
                <li key={u.id}><Link href={userHref(u.id)}><Avatar user={u} /><span><b>{u.name}</b><span className="meta">{u.bio}</span></span></Link><FollowButton user={u} /></li>
              ))}
            </ul>
          </section>
          {elsewhere.length > 0 && <section><h2>รีวิวจากคนที่คุณยังไม่ได้ติดตาม</h2>{elsewhere.slice(0, 6).map((l) => <LogItem key={l.id} log={l} />)}</section>}
        </>
      )}
    </>
  );
}
