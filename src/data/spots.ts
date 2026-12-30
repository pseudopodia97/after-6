import type { Spot } from "../lib/types.ts";

// Photos are openly licensed stand-ins until yours replace them: keep each credit while its photo is used.
// Seed data: coordinates and budgets are approximate. Check a spot, then set needsVerification to false.
export const spots: Spot[] = [
  {
    slug: "vetal-tekdi", name: "Vetal Tekdi", area: "kothrud", lat: 18.526, lng: 73.817,
    category: "hill", moods: ["fresh-air", "quiet"], budgetForTwo: 100, openLate: false,
    take: "A proper hill in the middle of the city, with an old quarry full of water at the top.",
    headsUp: "Start early enough to walk down in daylight.", needsVerification: true,
    photo: {
      src: "/spots/vetal-tekdi.webp", focus: "40% 50%",
      alt: "The old quarry on Vetal Tekdi, filled with water, dry grass in front",
      credit: { by: "DesiBoy101", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Vetal_Hill_quarry.jpg" },
    },
  },
  {
    slug: "cafe-goodluck", name: "Cafe Goodluck", area: "fc-road", lat: 18.5175, lng: 73.8415,
    category: "cafe", moods: ["hungry", "quiet"], budgetForTwo: 400, openLate: true,
    take: "Bun maska, chai and a shared table. It’s loud, so save the serious talk for the walk after.",
    headsUp: "There’s often a queue. It moves quickly.", needsVerification: true,
    photo: {
      src: "/spots/cafe-goodluck.webp", focus: "40% 50%",
      alt: "People at the counter of Cafe Goodluck late at night, motorbikes parked outside",
      credit: { by: "Unlisted Sightings", license: "CC BY 2.0", url: "https://www.flickr.com/photos/8804814@N08/2154485529" },
    },
  },
  {
    slug: "pashan-lake", name: "Pashan Lake", area: "pashan", lat: 18.534, lng: 73.785,
    category: "lake", moods: ["quiet", "romantic", "fresh-air"], budgetForTwo: 100, openLate: false,
    take: "Flat path, open water, lots of birds. Best in the last hour of light.",
    headsUp: "A before-dark plan. Carry mosquito repellent.", needsVerification: true,
    photo: {
      src: "/spots/pashan-lake.webp", focus: "50% 60%",
      alt: "Pashan Lake seen through the trees on a grey day",
      credit: { by: "DesiBoy101", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Pashan_Lake_view_through_the_trees.jpg" },
    },
  },
  {
    slug: "malaka-spice", name: "Malaka Spice", area: "koregaon-park", lat: 18.5363, lng: 73.893,
    category: "dinner", moods: ["romantic", "hungry"], budgetForTwo: 2000, openLate: false,
    take: "South-East Asian food under a lot of plants. This is the one to dress up for.",
    headsUp: "Call ahead for a weekend table.", needsVerification: true,
    photo: {
      src: "/spots/malaka-spice.webp", focus: "55% 60%",
      alt: "Tables under the plants at Malaka Spice",
      credit: { by: "Topher", license: "CC0", url: "https://wordpress.org/photos/photo/248620d3c0/" },
    },
  },
  {
    slug: "balewadi-high-street", name: "Balewadi High Street", area: "baner-balewadi", lat: 18.5705, lng: 73.7745,
    category: "stroll", moods: ["loud", "hungry"], budgetForTwo: 1500, openLate: true,
    take: "One long strip of places to eat. Walk it end to end first, then choose.",
    headsUp: "Parking is hard on weekends. Take a cab.", needsVerification: true,
    photo: {
      src: "/spots/balewadi-high-street.webp", focus: "50% 55%",
      alt: "Bun maska and two glasses of chai on a checked tablecloth, photographed in Balewadi",
      credit: { by: "Bhuppigraphy", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chai_bun_maska-Irani_cafe-pune,Maharashtra-008.jpg" },
    },
  },
  {
    slug: "vaishali", name: "Vaishali", area: "fc-road", lat: 18.5208, lng: 73.8412,
    category: "cafe", moods: ["hungry"], budgetForTwo: 500, openLate: false,
    take: "SPDP first, filter coffee last. Share a dosa in between.",
    headsUp: "Expect to wait for a table in the evening.", needsVerification: true,
    photo: {
      src: "/spots/vaishali.webp", focus: "62% 50%",
      alt: "The front of Vaishali on FC Road, a car passing",
      credit: { by: "Nehakale", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Vaishali_Hotel_F.C_Road.JPG" },
    },
  },
  {
    slug: "osho-teerth-park", name: "Osho Teerth Park", area: "koregaon-park", lat: 18.535, lng: 73.888,
    category: "park", moods: ["quiet", "romantic", "fresh-air"], budgetForTwo: 100, openLate: false,
    take: "Bamboo, a stream and narrow paths. The quietest walk in Koregaon Park.",
    headsUp: "Visiting hours are limited, so check before you leave home.", needsVerification: true,
    photo: {
      src: "/spots/osho-teerth-park.webp", focus: "55% 50%",
      alt: "A statue among tall bamboo in Osho Teerth Park",
      credit: { by: "Preity.133", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Pune_OSHO_Teerth_Park_Preeti-Parashar_11.JPG" },
    },
  },
  {
    slug: "toit-kalyani-nagar", name: "Toit", area: "kalyani-nagar", lat: 18.547, lng: 73.906,
    category: "drinks", moods: ["loud", "hungry"], budgetForTwo: 2500, openLate: true,
    take: "A big, loud brewpub. Come with an appetite and no plans for the morning.",
    headsUp: "Fills up on Fridays. Book the cab home first.", needsVerification: true,
    posterWord: "Beer.",
  },
  {
    slug: "kamala-nehru-park", name: "Kamala Nehru Park", area: "prabhat-road", lat: 18.5173, lng: 73.8355,
    category: "park", moods: ["quiet", "fresh-air"], budgetForTwo: 100, openLate: false,
    take: "There’s a fighter jet parked among the palm trees. Go and see it, then eat something outside the gate.",
    headsUp: "Lots of families in the evening.", needsVerification: true,
    photo: {
      src: "/spots/kamala-nehru-park.webp", focus: "65% 50%",
      alt: "A retired Air Force jet in Kamala Nehru Park, a lamp glowing behind it",
      credit: { by: "Deepak Patil", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:HAL_HF-24_Marut_(IAF)_in_Kamla_Nehru_park_-_panoramio.jpg" },
    },
  },
  {
    slug: "german-bakery", name: "German Bakery", area: "koregaon-park", lat: 18.5395, lng: 73.887,
    category: "cafe", moods: ["quiet", "hungry"], budgetForTwo: 700, openLate: true,
    take: "Cake, coffee and North Main Road going past. Two forks is enough.",
    headsUp: "Busy on weekend evenings.", needsVerification: true,
    photo: {
      src: "/spots/german-bakery.webp", focus: "30% 50%",
      alt: "Long wooden tables and yellow walls inside German Bakery in 2007",
      credit: { by: "KevinScott.Org", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:German_Bakery_Pune.jpg" },
    },
  },
  {
    slug: "dorabjee-and-sons", name: "Dorabjee & Sons", area: "camp", lat: 18.5135, lng: 73.882,
    category: "dinner", moods: ["hungry"], budgetForTwo: 900, openLate: false,
    take: "Old Parsi restaurant in Camp. Order the biryani.",
    headsUp: "Go early. Popular things run out.", needsVerification: true,
    posterWord: "Biryani.",
  },
  {
    slug: "baner-hill", name: "Baner Hill", area: "baner-balewadi", lat: 18.552, lng: 73.786,
    category: "hill", moods: ["fresh-air", "romantic"], budgetForTwo: 100, openLate: false,
    take: "A short climb, then the whole west side switching its lights on below you.",
    headsUp: "Carry a torch and don’t stay up there after dark.", needsVerification: true,
    photo: {
      src: "/spots/baner-hill.webp", focus: "60% 75%",
      alt: "City lights coming on below Baner Hill after sunset",
      credit: { by: "Naincy555", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Baner_hill_Pune_wonderful_evening_view.jpg" },
    },
  },
  {
    slug: "phoenix-marketcity", name: "Phoenix Marketcity", area: "viman-nagar", lat: 18.5622, lng: 73.9167,
    category: "stroll", moods: ["loud"], budgetForTwo: 1500, openLate: true,
    take: "Film, food court, air conditioning. The plan for when it’s pouring.",
    headsUp: "Take a photo of your parking pillar.", needsVerification: true,
    photo: {
      src: "/spots/phoenix-marketcity.webp", focus: "50% 60%",
      alt: "The front of Phoenix Marketcity lit up at night",
      credit: { by: "DesiBoy101", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Illuminated_facade_of_Phoenix_Market_City_in_Viman_Nagar.jpg" },
    },
  },
  {
    slug: "marz-o-rin", name: "Marz-O-Rin", area: "camp", lat: 18.5155, lng: 73.8785,
    category: "cafe", moods: ["hungry", "quiet"], budgetForTwo: 400, openLate: false,
    take: "Chicken sandwiches and cold coffee above MG Road. Try for a seat by the balcony.",
    headsUp: "An early evening stop, not a late one.", needsVerification: true,
    photo: {
      src: "/spots/marz-o-rin.webp", focus: "60% 50%",
      alt: "The Marz-O-Rin signboard on MG Road, balcony windows above it",
      credit: { by: "Noopur2612", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Marzorin_Cafe_in_Pune_by_Noopur_Patel.JPG" },
    },
  },
  {
    slug: "mahalunge-drive", name: "A drive past Mahalunge", area: "mahalunge", lat: 18.573, lng: 73.748,
    category: "drive", moods: ["drive", "romantic"], budgetForTwo: 300, openLate: true,
    take: "We’re still choosing the road for this one. Tell us yours on Instagram.",
    headsUp: "The map opens Mahalunge, not a specific stop.", needsVerification: true, placeholder: true,
    posterWord: "Which road?",
  },
  {
    slug: "wakad-chai-stop", name: "A chai stop in Wakad", area: "wakad", lat: 18.598, lng: 73.762,
    category: "cafe", moods: ["quiet", "drive"], budgetForTwo: 200, openLate: true,
    take: "We haven’t picked our Wakad chai yet. Send us yours.",
    headsUp: "The map opens Wakad, not a specific stop.", needsVerification: true, placeholder: true,
    posterWord: "Whose chai?",
  },
];
