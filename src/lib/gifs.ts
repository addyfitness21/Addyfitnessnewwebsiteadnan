import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** GIFs in public/gifs, by plan or program: weight-loss.gif plays on the Weight Loss card. Server only. */
export function findGifs(): Record<string, string> {
  const folder = join(process.cwd(), "public", "gifs");
  if (!existsSync(folder)) return {};
  return Object.fromEntries(
    readdirSync(folder)
      .filter((file) => /\.(gif|webp)$/i.test(file))
      .map((file) => [file.replace(/\.\w+$/, "").toLowerCase(), `/gifs/${encodeURIComponent(file)}`]),
  );
}
