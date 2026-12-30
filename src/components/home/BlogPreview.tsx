import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/posts";

export function BlogPreview() {
  return (
    <section className="flex flex-col gap-5 px-3 py-8 sm:px-8 lg:py-14">
      <div className="flex justify-between items-center gap-4">
        <h2 className="h2">From the blog</h2>
        <Link href="/blog" className="inline-flex items-center gap-2 text-[14px] font-bold min-h-11 flex-none">All articles <ArrowRight size={16} /></Link>
      </div>
      <div className="no-bar flex snap-x snap-mandatory gap-2.5 sm:gap-4 max-md:-mx-5 max-md:overflow-x-auto max-md:px-5 max-md:scroll-px-5 md:grid md:grid-cols-3">
        {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} className="flex-none snap-start max-md:w-[78vw] max-md:max-w-80" />)}
      </div>
    </section>
  );
}
