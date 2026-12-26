import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookView } from "@/components/BookView";
import { getWork, works } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => works.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).id);
  return { title: work?.title, description: work?.about };
}

export default async function BookPage({ params }: Props) {
  const work = getWork((await params).id);
  if (!work) notFound();
  return <BookView work={work} />;
}
