import type { Metadata } from "next";
import { BlogView } from "@/components/views/BlogView";

export const metadata: Metadata = {
  title: "Health blog",
  description: "Simple reading on fitness, nutrition and health for everyday Indian life.",
};

export default function Page() {
  return <BlogView />;
}
