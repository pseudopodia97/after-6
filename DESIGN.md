# After 6 design

Status: approved, built, then redesigned on 2026-12-30 around real photos of Pune after v1 looked generic. The brief and `design-ref.png` win over any design skill's defaults.

## What we take from the reference

- Full-bleed colour bands with rounded top corners, each sliding over the one before.
- A tab on every seam, tilted phones, big tight headlines on the left, and marker blocks behind key phrases.
- Category tabs sitting on top of white cards, each card with one full-width pill button.

What the brief changes: the reference has hairline borders, soft depth and Poppins-style type. We use thick ink borders, hard offset shadows and our own fonts. We don't copy its mascot, characters, copy, 3D scenes or ratings.

## What keeps it from looking generic

- Real photographs of the actual places, never clip-art. A caption never claims a photo shows somewhere it doesn't.
- Each band has its own layout. White cards appear only in the Cards band and the Surprise Us band (mood cards and ticket).
- Plain, specific copy. At most one joke per screen.
- Hard shadows only on things you can press, on cards and on phones.

## Colour

| Token | Hex | Text on it | Contrast with that text |
|---|---|---|---|
| `yellow` | #FFC700 | ink | 11.8 |
| `amber` | #FFB000 | ink | 10.1 |
| `cream` | #F4E6C3 | ink | 14.9 |
| `mint` | #D3ECE6 | ink | 14.8 |
| `blush` | #F4C6DF | ink | 12.3 |
| `white` | #FFFFFF | ink | 18.4 |
| `charcoal` | #141619 | white or yellow | 18.1 / 11.6 |
| `indigo` | #22264A | white or yellow | 14.5 / 9.3 |
| `muted` | #55534C | small notes on white only | 7+ |
| `river` | #9FD3CF | map water only | |
| `tile`, `tile-light`, `tile-edge` | #FFD23D, #FFDF73, #C98F00 | hero wall only | |
| `ink` | #141414 | borders, shadows, text | |

Rules:

- Never white text on yellow or amber (1.6 and 1.8).
- Ink disappears on the dark bands: 1.02 on charcoal, 1.27 on indigo. There, shadows turn yellow, and outlined controls get cream borders.
- Colour never carries meaning alone. Selected chips are yellow and also show a tick.

## Type

- **Bricolage Grotesque 800**: headlines, tracking -0.03em, line height 1.0. H1 is 44px on mobile and 88px on desktop; H2 is 34px and 56px.
- **Plus Jakarta Sans**: body and UI, 16px minimum on mobile, including inputs, so iOS doesn't zoom.
- **DM Mono**: price tags on cards and small details in the saved drawer, 12px minimum. Kept rare on purpose. Check that it has a ₹ glyph; if not, ₹ falls back to Plus Jakarta Sans.
- Loaded with `next/font`, so they are self-hosted.

## Shape, depth and motion

- Border: 2.5px solid ink. Radius: 16px cards, 32px band tops, full pills for buttons and chips.
- Shadow: `4px 4px 0` by default, `6px 6px 0` on featured cards and modals. No blur.
- Press: the element moves by its shadow offset and the shadow collapses to 0, in 80ms, using CSS.
- `motion` is used in three places: the hero phones settling into their tilt, the Surprise Us cards and ticket (the hand fans open on first view, the tapped card lifts, tickets are dealt), and saved items entering or leaving the drawer.
- With `prefers-reduced-motion`, all three show their final state at once.
- The page is fully readable before any script runs. No scroll-triggered reveals: the mood cards tilt when first seen, but they are never hidden. Nothing depends on hover.

## The 11 home page bands

The page order follows the visitor: pick an area, find a card, or let us choose. Everything after band 5 is for people still deciding.

| # | Band | Colour | Seam tab | What's in it |
|---|---|---|---|---|
| 1 | Hero | yellow | none | Headline, area select, GPS, a receding wall of photo tiles, twin tilted phones |
| 2 | Near you | cream | Nearby | Real map of Pune with rivers and roads; the three nearest spots numbered on it and listed beside it |
| 3 | Tonight's cards | white | Cards | Search, filters, sort, one wide lead card, then the grid |
| 4 | Surprise us | blush | Surprise us | A hand of five photo cards, one per mood. Tapping one deals a tilted ticket: two stops, total, Maps, save. Budget limit and "Surprise us tonight" |
| 5 | Three-stop evenings | charcoal | Routes | Four full-width rows, no cards: big total, three stepped photos, minutes between stops |
| 6 | What two people spend | mint | Budget | Huge prices, each followed by the names of the places that fit |
| 7 | Late | indigo | Late | Place names set large, one tall night photo crossing the seam |
| 8 | From Reel to plan | white | How it works | Sample caption with marker blocks; black fact tags peeling off the photo |
| 9 | Read before you go | cream | Blog | One lead story, two smaller |
| 10 | Check before you go | yellow | Honest bit | What we don't know, beside a doodle of the two of us (`CoupleDoodle.tsx`) |
| 11 | Footer | charcoal | After 6 | Areas, blog, photo credits, oversized wordmark |

- **Seam tabs** are black pills with white text that straddle the seam. Where either band is dark (4/5, 5/6, 6/7, 7/8, 10/11), the pill gets a yellow outline so it stays visible.
- **At 390px:** the headline, area select and GPS button sit above the fold. The phones sit below them, cropped by the seam. Cards run in one column, starting with six and a "Show all" button. The area chips swipe sideways, because pins on the small map are too close together to tap.
- **At 1440px:** content is 1200px wide. The hero and map split into two columns from 1280px, and cards run in three columns.

## Main pieces

- **Navbar:** bold "after 6" wordmark in a geometric pill, contained in `Logo.tsx` so you can swap it. Saved count on the right.
- **Spot card:** 4:3 poster, area tab on top, name, one-line opinion, mood, budget for two, distance if known. Buttons: save, and "Open in Google Maps".
- **Spot page:** 4:5 photo beside the details on desktop and stacked on mobile, then our take, a heads-up line, nearby spots, and a sticky Maps and Save bar.
- **Fallback poster:** one word (`posterWord`, or the name) set as large as fits on the area colour. Used by Toit, Dorabjee and the two placeholder spots.
- **Photo credits:** current photos are Creative Commons stand-ins. The credit shows on the spot page and in the footer. When you swap in your own photo, delete its `credit`.
- **Saved Tonight:** a bottom sheet on mobile and a side panel on desktop, built on native `<dialog>`. Shows stops, combined budget, "Send on WhatsApp", "Copy plan" and "Open route".
- **Unchecked label:** every `needsVerification` spot says "Approximate. Check before you go." on its card and page.

## States

- **No matches:** name the filter that is blocking results and offer to clear it.
- **GPS denied, slow or missing:** say so in one line and keep the area picker in use. Expected often inside Instagram.
- **Clipboard blocked:** show the plan in a selected text box to copy by hand.
- **Nothing saved:** a short line and a link to the cards.
- **Storage blocked:** saving works until the tab closes, and the drawer says so.

## Accessibility and Instagram browser

- Tap targets are at least 44x44px. Sticky bars add `env(safe-area-inset-bottom)`, and full-height layouts use `dvh`.
- Focus ring: 3px ink with a white gap on light bands, yellow on dark ones.
- Filters are real buttons with `aria-pressed`. Result counts are announced politely.
- The drawer traps focus, closes on Escape and returns focus to its opener.

## Voice

Warm, funny, specific, and honest about what we haven't checked. Written as "we". No tourism filler, ratings, follower counts, testimonials, or "verified today".

## Data and behaviour

- `Spot`: slug, name, area, lat, lng, moods, category, budgetForTwo, openLate, take, headsUp, photo? (src, alt, focus, credit?), posterWord?, reelUrl?, needsVerification.
- `Route`: slug, title, mood, three spot slugs. Its total is calculated from the spots.
- `TwoStop`: mood and two spot slugs, hand-picked. Its total and drive time are calculated from the spots.
- `Post`: slug, title, description, date, draft flag, and typed blocks (heading, paragraph, photo, spot). No MDX.
- Repository functions are async, so a Supabase or Sanity version can replace the file without changing pages.
- Filters live in the URL, so a filtered view can be shared.
- Distance is Haversine. ETA is distance x 1.4 for roads at 20 km/h, always labelled "rough".
- Maps links search by place name and area, because our seed coordinates are approximate. Coordinates are used only for distance.
- Google's mobile web links support three waypoints plus a destination. With more than four saved stops, the drawer opens the first four and says so.

## File tree

```text
src/
  app/
    layout.tsx              fonts, metadata, navbar, drawer
    page.tsx                the 11 bands
    globals.css             tokens and base styles
    not-found.tsx
    sitemap.ts
    robots.ts
    spot/[slug]/page.tsx
    blog/page.tsx
    blog/[slug]/page.tsx
    studio/page.tsx         404 in production
  components/
    Band.tsx                colour, rounded top, seam tab
    Navbar.tsx
    Logo.tsx
    Footer.tsx
    HeroScene.tsx           photo wall and phones
    PuneMap.tsx
    PhotoCredit.tsx
    PostCard.tsx
    AreaPicker.tsx          chips and GPS
    SpotCard.tsx
    SpotPoster.tsx          photo or one big word
    SpotBrowser.tsx         search, filters, sort, grid
    SurpriseUs.tsx
    RouteRow.tsx
    SaveButton.tsx
    SavedDrawer.tsx
    PostBody.tsx            renders blog blocks
    StudioEditor.tsx        preview, crops, export
  config/site.ts            name, handle, tagline, IG URL, site URL
  data/
    areas.ts                11 areas with centre points
    spots.ts                16 spots
    routes.ts               4 routes
    evenings.ts             15 two-stop pairs, three per mood
    posts.ts                3 drafts
    map.ts                  rivers and roads from OpenStreetMap (ODbL, credit required)
  lib/
    types.ts
    repository.ts
    geo.ts                  distance and ETA
    filters.ts
    plan.ts                 budget total, WhatsApp text, Maps URL
    saved.ts                localStorage store
    lib.test.ts             geo, filters, plan and data checks
public/spots/               WebP photos
```
