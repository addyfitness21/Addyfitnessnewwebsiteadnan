import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ManagementDetailView } from "@/components/views/ManagementDetailView";
import { partnerModels } from "@/lib/catalog";

const items = partnerModels;

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/management/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = items.find((i) => i.slug === slug);
  return x ? { title: x.title, description: x.pitch } : {};
}

export default async function Page({ params }: PageProps<"/management/[slug]">) {
  const { slug } = await params;
  const model = items.find((i) => i.slug === slug);
  if (!model) notFound();
  return <ManagementDetailView model={model} />;
}
