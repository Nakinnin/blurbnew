"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { useUi } from "./Ui";

export function Nav() {
  const path = usePathname();
  const { openLog } = useUi();
  const bookId = path.startsWith("/book/") ? path.split("/")[2] : undefined;
  const item = (href: string, icon: "home" | "search" | "user", text: string) => (
    <Link href={href} aria-current={path === href ? "page" : undefined}><Icon name={icon} />{text}</Link>
  );
  return (
    <nav className="nav" aria-label="เมนูหลัก">
      {item("/", "home", "หน้าแรก")}
      {item("/search", "search", "ค้นหา")}
      <button className="nav-log" onClick={() => openLog({ workId: bookId })}><Icon name="plus" />บันทึก</button>
      {item("/me", "user", "โปรไฟล์")}
    </nav>
  );
}
