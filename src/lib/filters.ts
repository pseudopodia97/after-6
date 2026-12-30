import { areas, budgets, moods } from "../data/areas.ts";
import { distanceKm } from "./geo.ts";
import type { AreaSlug, LatLng, Mood, Spot } from "./types.ts";

export const sorts = ["near", "cheap", "name"] as const;
export type Sort = (typeof sorts)[number];

export type Filters = {
  q: string;
  area: AreaSlug | null;
  mood: Mood | null;
  budget: number | null;
  late: boolean;
  sort: Sort | null;
};

export const noFilters: Filters = { q: "", area: null, mood: null, budget: null, late: false, sort: null };

/** Reads filters from the URL and ignores anything we don't recognise. */
export function parseFilters(params: { get(key: string): string | null }): Filters {
  return {
    q: params.get("q") ?? "",
    area: areas.find((a) => a.slug === params.get("area"))?.slug ?? null,
    mood: moods.find((m) => m.slug === params.get("mood"))?.slug ?? null,
    budget: budgets.find((b) => String(b) === params.get("budget")) ?? null,
    late: params.get("late") === "1",
    sort: sorts.find((s) => s === params.get("sort")) ?? null,
  };
}

export function toQuery(f: Filters) {
  const params = new URLSearchParams();
  if (f.q.trim()) params.set("q", f.q.trim());
  if (f.area) params.set("area", f.area);
  if (f.mood) params.set("mood", f.mood);
  if (f.budget) params.set("budget", String(f.budget));
  if (f.late) params.set("late", "1");
  if (f.sort) params.set("sort", f.sort);
  return params.toString();
}

const areaName = (slug: AreaSlug) => areas.find((a) => a.slug === slug)!.name;

export function applyFilters(spots: Spot[], f: Filters, origin: LatLng | null) {
  const words = f.q.toLowerCase().replace(/'/g, "’").split(/\s+/).filter(Boolean);
  const found = spots.filter((s) => {
    const text = [s.name, areaName(s.area), s.take, s.category, ...s.moods].join(" ").toLowerCase();
    return (
      words.every((w) => text.includes(w)) &&
      (!f.area || s.area === f.area) &&
      (!f.mood || s.moods.includes(f.mood)) &&
      (!f.budget || s.budgetForTwo <= f.budget) &&
      (!f.late || s.openLate)
    );
  });
  const sort = f.sort ?? (origin ? "near" : null);
  if (sort === "cheap") found.sort((a, b) => a.budgetForTwo - b.budgetForTwo);
  if (sort === "name") found.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "near" && origin) found.sort((a, b) => distanceKm(origin, a) - distanceKm(origin, b));
  return found;
}

/** Active filters that would bring results back if you dropped just that one. */
export function blockingFilters(spots: Spot[], f: Filters) {
  return (["q", "area", "mood", "budget", "late"] as const).filter(
    (key) => f[key] && applyFilters(spots, { ...f, [key]: noFilters[key] }, null).length > 0,
  );
}
