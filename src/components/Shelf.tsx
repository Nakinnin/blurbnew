"use client";

import Link from "next/link";
import { useState } from "react";
import { getUser, getWork, ME } from "@/lib/data";
import { shortDate } from "@/lib/logic";
import type { Log } from "@/lib/types";
import { Cover } from "./Cover";
import { Stars } from "./Stars";
import { useUi } from "./Ui";

/** ชั้นหนังสือแบบหันสัน แตะสันเพื่อดึงเล่มออกมาดู */
export function Shelf({ logs, label }: { logs: Log[]; label: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const { openLog } = useUi();
  const open = logs.find((l) => l.id === openId);
  const work = open && getWork(open.workId);
  const user = open && getUser(open.userId);

  return (
    <div>
      <div className="shelf" role="group" aria-label={label}>
        {logs.map((l) => {
          const w = getWork(l.workId)!;
          const [bg, art, ink] = w.colors;
          return (
            <button
              key={l.id}
              className="spine"
              aria-expanded={l.id === openId}
              onClick={() => setOpenId(l.id === openId ? null : l.id)}
              style={{ background: bg, color: ink, width: 30 + w.pages / 22, height: 142 + (w.pages % 7) * 7 }}
            >
              <span className="spine-band" style={{ background: art }} />
              <span className="spine-title">{w.title}</span>
              <span className="spine-band" style={{ background: art }} />
            </button>
          );
        })}
      </div>
      {open && work && user && (
        <div className="pulled">
          <Link href={`/book/${work.id}`} className="pulled-cover"><Cover work={work} /></Link>
          <div>
            <Link href={`/book/${work.id}`} className="title">{work.title}</Link>
            <p className="meta">{user.id === ME ? "คุณ" : user.name} {open.status === "dnf" ? "อ่านไม่จบ" : "อ่านจบ"} {shortDate(open.date)}</p>
            {open.rating !== null && <Stars value={open.rating} />}
            {user.id === ME && <button className="text-button" onClick={() => openLog({ log: open })}>แก้ไขบันทึก</button>}
          </div>
        </div>
      )}
    </div>
  );
}
