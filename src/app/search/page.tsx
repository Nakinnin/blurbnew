import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/components/SearchView";

export const metadata: Metadata = { title: "ค้นหา" };

export default function SearchPage() {
  return <Suspense><SearchView /></Suspense>;
}
