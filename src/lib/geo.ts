import type { LatLng } from "./types.ts";

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Haversine distance in km. */
export function distanceKm(a: LatLng, b: LatLng) {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Rough evening drive: roads run about 1.4x the straight line, at about 20 km/h. */
export const etaMinutes = (km: number) => Math.max(5, Math.round((((km * 1.4) / 20) * 60) / 5) * 5);

export const formatKm = (km: number) => (km < 1 ? "under 1 km" : `${km.toFixed(1)} km`);

export function nearest<T extends LatLng>(from: LatLng, items: T[]) {
  return items
    .map((item) => ({ item, km: distanceKm(from, item) }))
    .sort((a, b) => a.km - b.km);
}
