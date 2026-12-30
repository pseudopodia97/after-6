"use client";
import Link from "next/link";
import { Suspense } from "react";
import { areas } from "@/data/areas";
import { noFilters, type Filters } from "@/lib/filters";
import { etaMinutes, formatKm, nearest } from "@/lib/geo";
import { startGps, stopGps, useGps } from "@/lib/gps";
import { spotMapUrl } from "@/lib/plan";
import type { AreaSlug, LatLng, Spot } from "@/lib/types";
import { useFilters } from "@/lib/useFilters";
import { Icon } from "./Icon";
import { PuneMap } from "./PuneMap";
import { SpotPoster } from "./SpotPoster";

type ViewProps = { filters: Filters; origin: LatLng | null; originName?: string; setFilters: (patch: Partial<Filters>) => void };

function GpsButton() {
  const { status } = useGps();
  return (
    <button type="button" className={`btn ${status === "on" ? "btn-yellow" : ""}`} aria-pressed={status === "on"} disabled={status === "locating"} onClick={status === "on" ? stopGps : startGps}>
      <Icon name={status === "on" ? "check" : "gps"} />
      {status === "locating" ? "Finding you..." : status === "on" ? "Using my GPS" : "Use my GPS"}
    </button>
  );
}

function GpsMessage() {
  const { message, status } = useGps();
  return <p role="status" className={message ? "mt-4 font-semibold" : ""}>{status === "locating" ? "" : message}</p>;
}

function HeroView({ filters, setFilters }: Pick<ViewProps, "filters" | "setFilters">) {
  const { status } = useGps();
  return (
    <div className="max-w-[31rem]">
      <label htmlFor="hero-area" className="mb-2 block font-bold">Where are you tonight?</label>
      <select id="hero-area" className="field !min-h-14 shadow-[4px_4px_0_var(--hard)]" value={filters.area ?? ""} onChange={(e) => setFilters({ area: (e.target.value || null) as AreaSlug | null })}>
        <option value="">Anywhere in Pune</option>
        {areas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
      </select>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={status === "on" ? "#nearby" : "#cards"} className="btn btn-ink flex-1 whitespace-nowrap">{status === "on" ? "See what’s close" : "Show me spots"}<Icon name="arrow" /></a>
        <GpsButton />
      </div>
      <GpsMessage />
    </div>
  );
}

function HeroLive() {
  return <HeroView {...useFilters()} />;
}

export function HeroPicker() {
  return <Suspense fallback={<HeroView filters={noFilters} setFilters={() => {}} />}><HeroLive /></Suspense>;
}

function NearbyView({ spots, filters, origin, originName, setFilters }: ViewProps & { spots: Spot[] }) {
  // Nothing picked yet: start from FC Road and say so, rather than show an empty band.
  const from = origin ?? areas.find((a) => a.slug === "fc-road")!;
  const name = originName ?? "FC Road";
  const closest = nearest(from, spots.filter((s) => !s.placeholder)).slice(0, 3);
  const pick = (slug: AreaSlug) => { stopGps(); setFilters({ area: filters.area === slug ? null : slug }); };
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:gap-12">
      <div className="contents xl:block">
        <div>
          <h2 className="h2">What’s near you</h2>
          <p className="mt-4 mb-5 text-lg">Tap your side of town, or let your phone find you.</p>
          <GpsButton />
          <GpsMessage />
        </div>
        <div className="order-3 xl:mt-10">
          <h3 className="mb-3 text-2xl" aria-live="polite">{origin ? `Closest to ${name}` : "Starting from FC Road"}</h3>
          <ol>
            {closest.map(({ item, km }, i) => (
              <li key={item.slug} className="flex items-center gap-4 border-t-[2.5px] border-ink py-3">
                <span className="relative h-20 w-20 shrink-0">
                  <span className="block h-full w-full overflow-hidden rounded-xl"><SpotPoster spot={item} sizes="80px" decorative /></span>
                  <span aria-hidden className="absolute -top-2 -left-2 grid h-7 w-7 place-items-center rounded-full border-[2.5px] border-ink bg-yellow font-display text-sm font-extrabold">{i + 1}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <Link href={`/spot/${item.slug}`} className="flex min-h-11 items-center font-display text-xl leading-tight font-extrabold tracking-tight hover:underline">{item.name}</Link>
                  <span className="block text-[0.9375rem]">{formatKm(km)}, roughly {etaMinutes(km)} min</span>
                </span>
                <a href={spotMapUrl(item)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.name} in Google Maps`} className="btn w-12 shrink-0 !px-0"><Icon name="route" /></a>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="order-2 -mx-5 xl:mx-0 xl:self-center">
        <PuneMap from={from} closest={closest.map((c) => c.item)} selected={filters.area} onPick={pick} />
        <p className="px-5 text-xs xl:px-0">Map data © <a className="inline-flex min-h-11 items-center underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></p>
        <div className="rail mt-1 gap-2.5 px-5 py-1 xl:hidden" role="group" aria-label="Pick your area">
          {areas.map((a) => {
            const on = filters.area === a.slug;
            return <button key={a.slug} type="button" className="chip shrink-0" aria-pressed={on} onClick={() => pick(a.slug)}>{on && <Icon name="check" size={16} />}{a.name}</button>;
          })}
        </div>
      </div>
    </div>
  );
}

function NearbyLive({ spots }: { spots: Spot[] }) {
  return <NearbyView spots={spots} {...useFilters()} />;
}

export function Nearby({ spots }: { spots: Spot[] }) {
  return <Suspense fallback={<NearbyView spots={spots} filters={noFilters} origin={null} setFilters={() => {}} />}><NearbyLive spots={spots} /></Suspense>;
}
