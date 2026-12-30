"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { areas } from "../data/areas.ts";
import { parseFilters, toQuery, type Filters } from "./filters.ts";
import { useGps } from "./gps.ts";

/** Filters from the URL, plus where distances are measured from. Needs a Suspense boundary. */
export function useFilters() {
  const pathname = usePathname();
  const filters = parseFilters(useSearchParams());
  const gps = useGps();
  const area = areas.find((a) => a.slug === filters.area) ?? null;
  return {
    filters,
    gps,
    area,
    origin: gps.at ?? area,
    originName: gps.at ? "you" : area?.name,
    setFilters(patch: Partial<Filters>) {
      // Read the live URL so two quick changes don't overwrite each other.
      const query = toQuery({ ...parseFilters(new URLSearchParams(window.location.search)), ...patch });
      window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
    },
  };
}
