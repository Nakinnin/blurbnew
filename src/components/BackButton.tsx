"use client";

import { useRouter } from "next/navigation";
import { Icon } from "./Icon";

export function BackButton() {
  const router = useRouter();
  return (
    <button className="icon-button back" aria-label="ย้อนกลับ" onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}>
      <Icon name="back" />
    </button>
  );
}
