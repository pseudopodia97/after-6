import Link from "next/link";
import { areas, moods } from "@/data/areas";
import { etaMinutes, formatKm } from "@/lib/geo";
import { rupees, spotMapUrl } from "@/lib/plan";
import type { Spot } from "@/lib/types";
import { SaveButton } from "./SaveButton";
import { SpotPoster, toneBg } from "./SpotPoster";

export function Unchecked({ spot }: { spot: Spot }) {
  if (!spot.needsVerification) return null;
  return <p className="text-[0.8125rem] text-muted">{spot.placeholder ? "Placeholder. We haven’t picked this one yet." : "Approximate. Check before you go."}</p>;
}

type Props = { spot: Spot; km?: number; from?: string; wide?: boolean };

export function SpotCard({ spot, km, from, wide }: Props) {
  const area = areas.find((a) => a.slug === spot.area)!;
  const mood = moods.find((m) => m.slug === spot.moods[0])!.name;
  return (
    <article className="flex h-full flex-col">
      <p className={`relative z-10 -mb-[2.5px] self-start rounded-t-xl border-[2.5px] border-b-0 border-ink px-3 pt-1 pb-1.5 text-sm font-bold text-ink ${toneBg[area.tone]}`}>{area.name}</p>
      <div className={`panel flex flex-1 flex-col overflow-hidden !rounded-tl-none ${wide ? "panel-lg lg:flex-row" : ""}`}>
        <Link href={`/spot/${spot.slug}`} tabIndex={-1} aria-hidden className={`block aspect-[4/3] border-b-[2.5px] border-ink ${wide ? "lg:aspect-auto lg:w-[56%] lg:border-r-[2.5px] lg:border-b-0" : ""}`}>
          <SpotPoster spot={spot} sizes={wide ? "(min-width: 64rem) 460px, 100vw" : "(min-width: 64rem) 390px, (min-width: 40rem) 50vw, 100vw"} decorative />
        </Link>
        <div className="flex flex-1 flex-col gap-2 p-4 pt-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className={wide ? "text-2xl lg:text-4xl" : "text-2xl"}>
              <Link href={`/spot/${spot.slug}`} className="flex min-h-11 items-center decoration-[3px] underline-offset-4 hover:underline">{spot.name}</Link>
            </h3>
            <p className="price mt-2 shrink-0"><span className="sr-only">About </span>{rupees(spot.budgetForTwo)}<span className="sr-only"> for two</span></p>
          </div>
          <p className={wide ? "lg:text-lg" : ""}>{spot.take}</p>
          {wide && <p className="max-lg:hidden">{spot.headsUp}</p>}
          <p className="mt-auto pt-1 text-[0.9375rem] font-semibold">
            {km === undefined ? `${mood}${spot.openLate ? ", usually open late" : ""}` : `${formatKm(km)} from ${from}, roughly ${etaMinutes(km)} min`}
          </p>
          <Unchecked spot={spot} />
          <div className="flex gap-3 pt-1 pr-1 pb-1">
            <a href={spotMapUrl(spot)} target="_blank" rel="noopener noreferrer" className="btn btn-yellow flex-1 !px-2 text-[0.9375rem] whitespace-nowrap">
              Open in Google Maps<span className="sr-only">: {spot.name}</span>
            </a>
            <SaveButton slug={spot.slug} name={spot.name} compact />
          </div>
        </div>
      </div>
    </article>
  );
}
