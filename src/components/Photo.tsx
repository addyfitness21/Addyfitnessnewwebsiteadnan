import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";

/** Fills its nearest positioned parent. */
export function Photo({ name, alt = "", sizes = "(max-width: 640px) 100vw, 420px", className = "", preload = false }: { name: ImageKey; alt?: string; sizes?: string; className?: string; preload?: boolean }) {
  return <Image src={images[name]} alt={alt} fill sizes={sizes} preload={preload} decoding={preload ? "sync" : "async"} className={`zoom-img object-cover ${className}`} />;
}
