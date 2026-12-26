"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { KIND_LABEL, ME, users, works } from "@/lib/data";
import { userHref } from "@/lib/href";
import { matchUser, matchWork } from "@/lib/logic";
import type { WorkKind } from "@/lib/types";
import { Avatar, FollowButton, WorkGrid } from "./Parts";

const isKind = (v: string | null): v is WorkKind => !!v && Object.hasOwn(KIND_LABEL, v);

export function SearchView() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [kind, setKind] = useState<WorkKind | "all">(isKind(params.get("kind")) ? (params.get("kind") as WorkKind) : "all");

  // เก็บคำค้นไว้ใน URL เพื่อให้กดย้อนกลับแล้วผลเดิมยังอยู่
  function update(q: string, k: WorkKind | "all") {
    setQuery(q);
    setKind(k);
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (k !== "all") next.set("kind", k);
    window.history.replaceState(null, "", next.size ? `/search?${next}` : "/search");
  }

  const found = works.filter((w) => (kind === "all" || w.kind === kind) && matchWork(w, query));
  const people = query.trim() && kind === "all" ? users.filter((u) => u.id !== ME && matchUser(u, query)) : [];

  return (
    <>
      <h1>ค้นหา</h1>
      <input className="field" type="search" enterKeyHint="search" value={query} onChange={(e) => update(e.target.value, kind)} placeholder="ชื่อเรื่อง ผู้เขียน หรือนักอ่าน" aria-label="ค้นหา" />
      <div className="chips" role="group" aria-label="ประเภท">
        {(["all", ...Object.keys(KIND_LABEL)] as (WorkKind | "all")[]).map((k) => (
          <button key={k} className="pill" aria-pressed={k === kind} onClick={() => update(query, k)}>{k === "all" ? "ทั้งหมด" : KIND_LABEL[k]}</button>
        ))}
      </div>
      {people.length > 0 && (
        <ul className="people">
          {people.map((u) => <li key={u.id}><Link href={userHref(u.id)}><Avatar user={u} /><span><b>{u.name}</b><span className="meta">{u.bio}</span></span></Link><FollowButton user={u} /></li>)}
        </ul>
      )}
      {found.length > 0 && <WorkGrid works={found} />}
      {found.length === 0 && people.length === 0 && (
        <p className="empty">ไม่พบ “{query}” ลองคำที่สั้นลงหรือเลือกประเภททั้งหมด เวอร์ชันทดลองมีหนังสือสมมติ {works.length} เล่ม</p>
      )}
    </>
  );
}
