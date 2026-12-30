import { areas } from "../data/areas.ts";
import type { Spot } from "./types.ts";

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const totalBudget = (spots: Spot[]) => spots.reduce((sum, s) => sum + s.budgetForTwo, 0);

// Search by name, not coordinates: our coordinates are only approximate.
const place = (s: Spot) => {
  const area = areas.find((a) => a.slug === s.area)!.name;
  return s.placeholder ? `${area}, Pune` : `${s.name}, ${area}, Pune`;
};

export const spotMapUrl = (s: Spot) =>
  `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: place(s) })}`;

/** Google's mobile web links take three waypoints plus a destination. */
export const MAX_MAP_STOPS = 4;

export function routeMapUrl(spots: Spot[]) {
  const stops = spots.slice(0, MAX_MAP_STOPS).map(place);
  const params = new URLSearchParams({ api: "1", travelmode: "driving", destination: stops.at(-1) ?? "Pune" });
  if (stops.length > 1) params.set("waypoints", stops.slice(0, -1).join("|"));
  return `https://www.google.com/maps/dir/?${params}`;
}

export function planText(spots: Spot[], siteName: string) {
  const stops = spots.map((s, i) => {
    const area = areas.find((a) => a.slug === s.area)!.name;
    return `${i + 1}. ${s.name}, ${area} (about ${rupees(s.budgetForTwo)})`;
  });
  return [
    `*Tonight’s plan, from ${siteName}*`,
    "",
    ...stops,
    "",
    `Roughly ${rupees(totalBudget(spots))} for two. Prices are approximate, so check before we go.`,
    "",
    `${spots.length > MAX_MAP_STOPS ? `Map (first ${MAX_MAP_STOPS} stops)` : "Map"}: ${routeMapUrl(spots)}`,
  ].join("\n");
}

export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
