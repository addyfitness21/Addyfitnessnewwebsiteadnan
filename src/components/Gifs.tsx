"use client";

import Image from "next/image";
import { createContext, use } from "react";
import type { ImageKey } from "@/lib/images";
import { Photo } from "./Photo";

const Files = createContext<Record<string, string>>({});

export function GifProvider({ files, children }: { files: Record<string, string>; children: React.ReactNode }) {
  return <Files value={files}>{children}</Files>;
}

/** The GIF of this plan or program. Its photo shows instead when there is no GIF, or when the visitor turned motion off. */
export function CardPicture({ slug, image }: { slug: string; image: ImageKey }) {
  const gif = use(Files)[slug];
  return (
    <>
      <Photo name={image} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px" className={gif ? "hidden motion-reduce:block" : ""} />
      {gif && <Image src={gif} alt="" fill unoptimized className="zoom-img object-cover motion-reduce:hidden" />}
    </>
  );
}
