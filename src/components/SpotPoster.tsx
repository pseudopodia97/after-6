import Image from "next/image";
import { areas } from "@/data/areas";
import type { Spot, Tone } from "@/lib/types";

export const toneBg: Record<Tone, string> = { yellow: "bg-yellow", cream: "bg-cream", mint: "bg-mint", blush: "bg-blush" };

type Props = { spot: Spot; sizes: string; eager?: boolean; decorative?: boolean };

/** The photo when there is one, otherwise a word set as large as the frame allows. Fills its parent. */
export function SpotPoster({ spot, sizes, eager, decorative }: Props) {
  const { photo } = spot;
  if (photo) {
    return (
      <span className="relative block h-full w-full overflow-hidden bg-ink">
        <Image src={photo.src} alt={decorative ? "" : photo.alt} fill sizes={sizes} priority={eager} unoptimized={photo.src.startsWith("blob:")} style={{ objectPosition: photo.focus }} className="object-cover" />
      </span>
    );
  }
  const word = spot.posterWord ?? spot.name;
  return (
    <span aria-hidden className={`@container flex h-full w-full items-end overflow-hidden text-ink ${toneBg[areas.find((a) => a.slug === spot.area)!.tone]}`}>
      <span className="block p-[5cqw] font-display leading-[0.85] font-extrabold tracking-[-0.05em]" style={{ fontSize: `${Math.min(46, 135 / Math.max(...word.split(" ").map((w) => w.length)))}cqw` }}>{word}</span>
    </span>
  );
}
