export type LatLng = { lat: number; lng: number };

export type Tone = "yellow" | "cream" | "mint" | "blush";

export type AreaSlug =
  | "baner-balewadi" | "mahalunge" | "koregaon-park" | "kalyani-nagar" | "viman-nagar" | "fc-road"
  | "camp" | "prabhat-road" | "kothrud" | "wakad" | "pashan";

export type Area = LatLng & { slug: AreaSlug; name: string; tone: Tone };

export type Mood = "quiet" | "romantic" | "hungry" | "fresh-air" | "loud" | "drive";

export type Category = "cafe" | "dinner" | "drinks" | "stroll" | "hill" | "park" | "lake" | "drive";

/** Credit is required for Creative Commons photos. Leave it out for your own. */
export type Photo = { src: string; alt: string; focus: string; credit?: { by: string; license: string; url: string } };

export type Spot = LatLng & {
  slug: string;
  name: string;
  area: AreaSlug;
  category: Category;
  moods: Mood[];
  /** Approximate rupees for two people. */
  budgetForTwo: number;
  openLate: boolean;
  take: string;
  headsUp: string;
  /** One still covers both crops; focus is the CSS object-position. */
  photo?: Photo;
  /** Set large in place of a photo. */
  posterWord?: string;
  reelUrl?: string;
  needsVerification: boolean;
  /** Stands in for a pick we have not made yet. */
  placeholder?: boolean;
};

export type EveningRoute = {
  slug: string;
  title: string;
  blurb: string;
  mood: Mood;
  stops: [string, string, string];
};

export type TwoStop = { mood: Mood; stops: [string, string] };

export type PostBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "photo"; spot: string; caption: string }
  | { type: "spot"; spot: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  draft: boolean;
  coverSpot: string;
  body: PostBlock[];
};
