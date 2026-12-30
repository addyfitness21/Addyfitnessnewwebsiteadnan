import Link from "next/link";
import type { Post } from "@/lib/posts";
import { ArrowRight } from "./icons";
import { Photo } from "./Photo";

/** One article: photo, title and date. Same shape as the plan and doctor cards. */
export function PostCard({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`group flex flex-col overflow-hidden rounded-[22px] bg-white text-black transition-shadow hover:shadow-[0_22px_44px_-26px_rgb(15_10_31/0.5)] sm:rounded-[28px] ${className}`}>
      <span className="relative aspect-[4/3] overflow-hidden"><Photo name={post.image} /></span>
      <span className="flex flex-1 flex-col justify-between gap-5 p-5">
        <strong className="text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[22px]">{post.title}</strong>
        <span className="flex items-center justify-between text-[15px] text-muted">{post.date}<span className="inline-flex items-center gap-2 font-semibold text-black">Read<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span></span>
      </span>
    </Link>
  );
}
