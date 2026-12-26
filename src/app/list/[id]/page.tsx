import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { WorkGrid } from "@/components/Parts";
import { getList, getUser, getWork, lists } from "@/lib/data";
import { userHref } from "@/lib/href";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => lists.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const list = getList((await params).id);
  return { title: list?.title, description: list?.about };
}

export default async function ListPage({ params }: Props) {
  const list = getList((await params).id);
  if (!list) notFound();
  const owner = getUser(list.userId)!;
  return (
    <>
      <BackButton />
      <h1>{list.title}</h1>
      <p>{list.about}</p>
      <p className="meta">โดย <Link href={userHref(owner.id)}>{owner.name}</Link></p>
      <WorkGrid works={list.workIds.map((id) => getWork(id)!)} />
    </>
  );
}
