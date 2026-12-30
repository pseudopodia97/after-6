"use client";
import { useSyncExternalStore } from "react";
import { distanceKm } from "./geo.ts";
import type { LatLng } from "./types.ts";

type Gps = { status: "idle" | "locating" | "on" | "error"; at: LatLng | null; message: string };

// Kept in memory only. The visitor's position never leaves the phone.
const idle: Gps = { status: "idle", at: null, message: "" };
let gps = idle;
const listeners = new Set<() => void>();
const set = (next: Gps) => {
  gps = next;
  listeners.forEach((l) => l());
};

export const useGps = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => void listeners.delete(l)),
    () => gps,
    () => idle,
  );

export const stopGps = () => set(idle);

export function startGps() {
  const fail = (why: string) => set({ status: "error", at: null, message: `${why} Pick an area instead, it works just as well.` });
  if (!("geolocation" in navigator)) return fail("This browser won’t share your location.");
  set({ status: "locating", at: null, message: "Finding you..." });
  // Some in-app browsers never answer. The built-in timeout doesn't cover that, so give up here.
  setTimeout(() => gps.status === "locating" && fail("Your browser didn’t answer."), 12_000);
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const at = { lat: coords.latitude, lng: coords.longitude };
      const km = distanceKm(at, { lat: 18.5204, lng: 73.8567 });
      const far = km > 40;
      set({
        status: "on",
        at,
        message: far ? `You’re about ${Math.round(km)} km from Pune. Bold. Sorting by distance anyway.` : "Found you. Everything is sorted by distance now.",
      });
    },
    (e) => fail(e.code === e.PERMISSION_DENIED ? "Location is switched off for this browser." : "We couldn’t find you."),
    { timeout: 10_000, maximumAge: 300_000 },
  );
}
