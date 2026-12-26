import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { ProfileView } from "@/components/ProfileView";
import { getUser, ME, users } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => users.filter((u) => u.id !== ME).map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUser((await params).id)?.name };
}

export default async function UserPage({ params }: Props) {
  const { id } = await params;
  if (id === ME) redirect("/me");
  const user = getUser(id);
  if (!user) notFound();
  return <><BackButton /><ProfileView user={user} /></>;
}
