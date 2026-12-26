"use client";

import { useState } from "react";
import { getWork, lists, ME } from "@/lib/data";
import { monthTitle, newestFirst } from "@/lib/logic";
import { actions, allLogs, useStore } from "@/lib/store";
import type { Log, User } from "@/lib/types";
import { Avatar, FollowButton, ListCard, LogItem, Tabs, WorkGrid } from "./Parts";
import { Shelf } from "./Shelf";
import { useUi } from "./Ui";

type Tab = "diary" | "reviews" | "want" | "lists";

export function ProfileView({ user }: { user: User }) {
  const store = useStore();
  const { openLog, toast } = useUi();
  const [tab, setTab] = useState<Tab>("diary");
  const mine = user.id === ME;
  const logs = allLogs(store).filter((l) => l.userId === user.id).sort(newestFirst);
  const reading = logs.filter((l) => l.status === "reading");
  const reviews = logs.filter((l) => l.review);
  const myLists = lists.filter((l) => l.userId === user.id);

  const months = new Map<string, Log[]>();
  for (const l of logs.filter((x) => x.status !== "reading")) {
    const key = monthTitle(l.date);
    months.set(key, [...(months.get(key) ?? []), l]);
  }

  const tabs: [Tab, string][] = [["diary", "ไดอารี่"], ["reviews", "รีวิว"], ...(mine ? [["want", "อยากอ่าน"] as [Tab, string]] : []), ["lists", "ลิสต์"]];

  return (
    <>
      <header className="profile">
        <Avatar user={user} />
        <div><h1>{user.name}</h1><p className="meta">@{user.id}</p></div>
        <FollowButton user={user} />
        <p className="bio">{user.bio}</p>
      </header>
      <section>
        <h2>เล่มโปรด</h2>
        <WorkGrid works={user.favorites.map((id) => getWork(id)!)} />
      </section>
      <Tabs items={tabs} value={tab} onChange={setTab} />

      {tab === "diary" && (
        <>
          {reading.length > 0 && <section><h2>กำลังอ่าน</h2>{reading.map((l) => <LogItem key={l.id} log={l} />)}</section>}
          {[...months].map(([month, items]) => (
            <section key={month}><h2>{month}</h2><Shelf logs={items} label={month} /></section>
          ))}
          {logs.length === 0 && (
            <div className="empty"><p>ชั้นนี้ยังว่าง เริ่มจากเล่มล่าสุดที่คุณอ่านจบ</p><button className="button primary" onClick={() => openLog()}>บันทึกเล่มแรก</button></div>
          )}
        </>
      )}
      {tab === "reviews" && (reviews.length ? reviews.map((l) => <LogItem key={l.id} log={l} />) : <p className="empty">ยังไม่มีรีวิว เขียนได้ตอนบันทึกการอ่าน</p>)}
      {tab === "want" && (store.want.length ? <WorkGrid works={store.want.map((id) => getWork(id)!)} /> : <p className="empty">ยังไม่มีเล่มที่เก็บไว้ แตะ “อยากอ่าน” ที่เล่มไหนก็ได้</p>)}
      {tab === "lists" && (myLists.length ? <div className="list-cards">{myLists.map((l) => <ListCard key={l.id} list={l} />)}</div> : <p className="empty">ยังไม่มีลิสต์</p>)}

      {mine && (
        <footer className="demo-note">
          <p>เวอร์ชันทดลอง หนังสือ คน และรีวิวเป็นเรื่องแต่ง สิ่งที่คุณบันทึกอยู่ในเบราว์เซอร์นี้เท่านั้น</p>
          <button className="text-button" onClick={() => { if (window.confirm("ลบสิ่งที่คุณบันทึกไว้ทั้งหมด แล้วกลับไปใช้ข้อมูลตัวอย่าง?")) { actions.reset(); toast({ text: "เริ่มใหม่แล้ว" }); } }}>เริ่มใหม่ด้วยข้อมูลตัวอย่าง</button>
        </footer>
      )}
    </>
  );
}
