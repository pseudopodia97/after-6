"use client";
import { Suspense, useEffect, useState } from "react";
import { site } from "@/config/site";
import { areas, budgets, moods } from "@/data/areas";
import { applyFilters, blockingFilters, noFilters, type Filters, type Sort } from "@/lib/filters";
import { distanceKm } from "@/lib/geo";
import { rupees } from "@/lib/plan";
import type { AreaSlug, LatLng, Spot } from "@/lib/types";
import { useFilters } from "@/lib/useFilters";
import { Icon } from "./Icon";
import { SpotCard } from "./SpotCard";

type ViewProps = { spots: Spot[]; filters: Filters; origin: LatLng | null; originName?: string; setFilters: (patch: Partial<Filters>) => void };

function View({ spots, filters: f, origin, originName, setFilters }: ViewProps) {
  const found = applyFilters(spots, f, origin);
  const active = Boolean(f.q || f.area || f.mood || f.budget || f.late);
  const names = {
    q: `"${f.q}"`,
    area: areas.find((a) => a.slug === f.area)?.name,
    mood: moods.find((m) => m.slug === f.mood)?.name,
    budget: `the ${rupees(f.budget ?? 0)} limit`,
    late: "open late",
  };
  const blocking = found.length ? [] : blockingFilters(spots, f);
  const reset = () => setFilters(noFilters);
  // Phones start with six cards so the bands below stay within reach.
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-[2fr_1.2fr_1.2fr_1.2fr]">
        <div className="relative col-span-2 md:col-span-1">
          <label htmlFor="q" className="mb-1.5 block text-sm font-bold">Search</label>
          <input id="q" type="search" enterKeyHint="search" autoComplete="off" className="field pl-11" placeholder="Biryani, sunset, Camp" value={f.q} onChange={(e) => setFilters({ q: e.target.value })} />
          <span className="pointer-events-none absolute bottom-3.5 left-3.5"><Icon name="search" /></span>
        </div>
        <div>
          <label htmlFor="area" className="mb-1.5 block text-sm font-bold">Area</label>
          <select id="area" className="field" value={f.area ?? ""} onChange={(e) => setFilters({ area: (e.target.value || null) as AreaSlug | null })}>
            <option value="">All areas</option>
            {areas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="budget-filter" className="mb-1.5 block text-sm font-bold">Budget for two</label>
          <select id="budget-filter" className="field" value={f.budget ?? ""} onChange={(e) => setFilters({ budget: Number(e.target.value) || null })}>
            <option value="">Any budget</option>
            {budgets.map((b) => <option key={b} value={b}>Up to {rupees(b)}</option>)}
          </select>
        </div>
        <div className="col-span-2 md:col-span-1">
          <label htmlFor="sort" className="mb-1.5 block text-sm font-bold">Sort by</label>
          <select id="sort" className="field" value={f.sort ?? ""} onChange={(e) => setFilters({ sort: (e.target.value || null) as Sort | null })}>
            <option value="">{origin ? "Nearest first" : "Our order"}</option>
            <option value="cheap">Cheapest first</option>
            <option value="name">A to Z</option>
          </select>
        </div>
      </div>

      <div className="-mx-5 mt-4 md:mx-0">
        <div className="rail gap-2.5 px-5 py-1.5 md:flex-wrap md:px-0" role="group" aria-label="Mood">
          {moods.map((m) => {
            const on = f.mood === m.slug;
            return <button key={m.slug} type="button" className="chip shrink-0" aria-pressed={on} onClick={() => setFilters({ mood: on ? null : m.slug })}>{on && <Icon name="check" size={16} />}{m.name}</button>;
          })}
          <button type="button" className="chip shrink-0" aria-pressed={f.late} onClick={() => setFilters({ late: !f.late })}>{f.late && <Icon name="check" size={16} />}Open late</button>
        </div>
      </div>

      <div className="mt-6 mb-6 flex min-h-11 items-center justify-between gap-4">
        <p role="status" className="font-bold">{found.length} {found.length === 1 ? "spot" : "spots"}{active ? " match" + (found.length === 1 ? "es" : "") : ""}</p>
        {active && <button type="button" className="link min-h-11 px-1" onClick={reset}>Clear filters</button>}
      </div>

      {found.length > 0 ? (
        <>
        <ul className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {found.map((s, i) => <li key={s.slug} className={`${i >= 6 && !showAll ? "max-sm:hidden" : ""} ${i === 0 && found.length > 3 ? "sm:col-span-2" : ""}`}><SpotCard spot={s} wide={i === 0 && found.length > 3} km={origin ? distanceKm(origin, s) : undefined} from={originName} /></li>)}
          {!active && (
            <li className="flex flex-col justify-end rounded-2xl bg-ink p-6 text-white max-sm:hidden">
              <p className="font-display text-4xl leading-none font-extrabold tracking-tight">Missing your favourite?</p>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex min-h-11 items-center self-start text-yellow">Tell us on Instagram</a>
            </li>
          )}
        </ul>
        {found.length > 6 && !showAll && <button type="button" className="btn btn-yellow mt-8 w-full sm:hidden" onClick={() => setShowAll(true)}>Show all {found.length} spots</button>}
        </>
      ) : (
        <div className="panel max-w-xl bg-cream p-6">
          <h3 className="text-2xl">Nothing fits all of that.</h3>
          <p className="mt-2">{blocking.length ? "Drop one of these and you’ll have options:" : "We don’t have that one yet. Clear the filters and have a look around."}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {blocking.map((key) => <button key={key} type="button" className="btn btn-yellow" onClick={() => setFilters({ [key]: noFilters[key] })}><Icon name="close" size={16} />Drop {names[key]}</button>)}
            <button type="button" className="btn" onClick={reset}>Clear filters</button>
          </div>
        </div>
      )}
    </>
  );
}

function Live({ spots }: { spots: Spot[] }) {
  const { filters, setFilters, ...rest } = useFilters();
  // Type into local state and write the URL after a pause: Safari limits rapid history updates.
  const [q, setQ] = useState(filters.q);
  useEffect(() => setQ((typed) => (typed.trim() === filters.q ? typed : filters.q)), [filters.q]);
  useEffect(() => {
    if (q.trim() === filters.q) return;
    const timer = setTimeout(() => setFilters({ q }), 350);
    return () => clearTimeout(timer);
  }, [q]);
  const update = ({ q: typed, ...patch }: Partial<Filters>) => {
    if (typed !== undefined) setQ(typed);
    if (Object.keys(patch).length) setFilters(typed === undefined ? patch : { ...patch, q: typed });
  };
  return <View spots={spots} {...rest} filters={{ ...filters, q }} setFilters={update} />;
}

export function SpotBrowser({ spots }: { spots: Spot[] }) {
  return <Suspense fallback={<View spots={spots} filters={noFilters} origin={null} setFilters={() => {}} />}><Live spots={spots} /></Suspense>;
}
