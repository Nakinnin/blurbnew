import type { Metadata } from "next";
import { ProfileView } from "@/components/ProfileView";
import { getUser, ME } from "@/lib/data";

export const metadata: Metadata = { title: "โปรไฟล์" };

export default function MePage() {
  return <ProfileView user={getUser(ME)!} />;
}
