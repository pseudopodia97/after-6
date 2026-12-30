import type { Area, Mood } from "../lib/types.ts";

// Centre points are approximate. They only drive distance, never map links.
export const areas: Area[] = [
  { slug: "baner-balewadi", name: "Baner-Balewadi", lat: 18.568, lng: 73.776, tone: "yellow" },
  { slug: "mahalunge", name: "Mahalunge", lat: 18.573, lng: 73.748, tone: "mint" },
  { slug: "koregaon-park", name: "Koregaon Park", lat: 18.5362, lng: 73.894, tone: "blush" },
  { slug: "kalyani-nagar", name: "Kalyani Nagar", lat: 18.548, lng: 73.902, tone: "yellow" },
  { slug: "viman-nagar", name: "Viman Nagar", lat: 18.567, lng: 73.914, tone: "mint" },
  { slug: "fc-road", name: "FC Road", lat: 18.523, lng: 73.841, tone: "yellow" },
  { slug: "camp", name: "Camp", lat: 18.514, lng: 73.879, tone: "blush" },
  { slug: "prabhat-road", name: "Prabhat Road", lat: 18.513, lng: 73.833, tone: "mint" },
  { slug: "kothrud", name: "Kothrud", lat: 18.507, lng: 73.807, tone: "cream" },
  { slug: "wakad", name: "Wakad", lat: 18.598, lng: 73.762, tone: "blush" },
  { slug: "pashan", name: "Pashan", lat: 18.537, lng: 73.79, tone: "cream" },
];

export const moods: { slug: Mood; name: string }[] = [
  { slug: "quiet", name: "Slow and quiet" },
  { slug: "romantic", name: "Romantic" },
  { slug: "hungry", name: "Very hungry" },
  { slug: "fresh-air", name: "Fresh air" },
  { slug: "loud", name: "Loud and fun" },
  { slug: "drive", name: "Long drive" },
];

export const budgets = [500, 1000, 2000];
