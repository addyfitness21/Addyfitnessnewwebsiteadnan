import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { PageShell } from "@/components/PageShell";
import { Photo } from "@/components/Photo";
import { posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.desc } : {};
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <PageShell bookBar>
      <section className="overflow-hidden rounded-[28px] light-bands bands-default text-black">
        <Nav active="blog" />
        <div className="mx-auto flex max-w-344 flex-wrap gap-3 px-4 pb-4 pt-4 sm:px-7 sm:pb-7">
          <div className="flex min-h-64 min-w-0 flex-[1_1_520px] flex-col justify-between gap-8 rounded-[24px] bg-white p-7">
            <nav aria-label="Breadcrumb" className="text-[13px] text-muted"><Link href="/blog">← All articles</Link></nav>
            <div className="flex flex-col gap-4">
              <h1 className="text-[clamp(30px,3.4vw,48px)] font-bold leading-[1.04] tracking-[-0.035em]">{post.title}</h1>
              <p className="text-[17px] leading-[1.5] text-muted">{post.desc}</p>
              <span className="text-[13px] text-muted">{post.date} · {post.tags.join(", ")}</span>
            </div>
          </div>
          <div className="relative min-h-64 min-w-0 flex-[1_1_420px] overflow-hidden rounded-[24px]">
            <Photo name={post.image} sizes="(max-width: 1024px) 100vw, 640px" preload />
          </div>
        </div>
      </section>
      <article className="mx-auto flex w-full max-w-190 flex-col gap-9 px-4 py-12">
        {post.body.map((part) => (
          <section key={part.heading} className="flex flex-col gap-3">
            <h2 className="text-[28px] leading-[1.15] tracking-[-0.03em]">{part.heading}</h2>
            <p className="text-[18px] leading-[1.7] text-line">{part.text}</p>
          </section>
        ))}
        <p className="rounded-[18px] bg-white p-5 text-[14px] leading-[1.5] text-muted">This article is general information, not medical advice. Please speak to a doctor about your own health.</p>
        <Link href={post.next.href} className="flex items-center justify-between gap-4 rounded-[24px] bg-lime p-6 text-[20px] font-bold">
          {post.next.label}
          <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-pine text-lime"><ArrowRight /></span>
        </Link>
      </article>
    </PageShell>
  );
}
