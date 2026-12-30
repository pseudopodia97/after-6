import type { EveningRoute } from "../lib/types.ts";

export const routes: EveningRoute[] = [
  {
    slug: "west-side-sunset", title: "Sunset first, dinner later", mood: "fresh-air",
    blurb: "Lake, hill, then a strip full of food you’ve earned.",
    stops: ["pashan-lake", "baner-hill", "balewadi-high-street"],
  },
  {
    slug: "kp-dressed-up", title: "KP, slightly dressed up", mood: "romantic",
    blurb: "A slow walk, a shared cake, and a proper dinner.",
    stops: ["osho-teerth-park", "german-bakery", "malaka-spice"],
  },
  {
    slug: "old-pune-small-bill", title: "Old Pune, small bill", mood: "quiet",
    blurb: "Three classics, and change left over for an auto.",
    stops: ["kamala-nehru-park", "cafe-goodluck", "vaishali"],
  },
  {
    slug: "east-side-loud", title: "Biryani, film, one more round", mood: "loud",
    blurb: "For the night neither of you has work tomorrow.",
    stops: ["dorabjee-and-sons", "phoenix-marketcity", "toit-kalyani-nagar"],
  },
];
