import assert from "node:assert/strict";
import { test } from "node:test";
import { areas } from "../data/areas.ts";
import { evenings } from "../data/evenings.ts";
import { posts } from "../data/posts.ts";
import { routes } from "../data/routes.ts";
import { spots } from "../data/spots.ts";
import { applyFilters, blockingFilters, noFilters, parseFilters, toQuery } from "./filters.ts";
import { distanceKm, etaMinutes } from "./geo.ts";
import { planText, routeMapUrl, totalBudget } from "./plan.ts";

test("distance and ETA", () => {
  const a = { lat: 18, lng: 73 };
  assert.equal(distanceKm(a, a), 0);
  assert.ok(Math.abs(distanceKm(a, { lat: 19, lng: 73 }) - 111.2) < 0.1);
  assert.equal(etaMinutes(0), 5);
  assert.equal(etaMinutes(10), 40);
});

test("filters combine, sort, and don't mutate the source", () => {
  const before = spots.map((s) => s.slug);
  const cheap = applyFilters(spots, { ...noFilters, budget: 500, sort: "cheap" }, null);
  assert.ok(cheap.length && cheap.every((s) => s.budgetForTwo <= 500));
  const near = applyFilters(spots, noFilters, areas.find((a) => a.slug === "camp")!);
  assert.equal(near[0].area, "camp");
  assert.deepEqual(applyFilters(spots, { ...noFilters, q: "  KOREGAON cake " }, null).map((s) => s.slug), ["german-bakery"]);
  assert.deepEqual(spots.map((s) => s.slug), before);
});

test("bad URL values are ignored and good ones round-trip", () => {
  assert.deepEqual(parseFilters(new URLSearchParams("area=mumbai&budget=7&sort=x&mood=")), noFilters);
  const f = { ...noFilters, q: "chai", area: "wakad" as const, late: true, budget: 500 };
  assert.deepEqual(parseFilters(new URLSearchParams(toQuery(f))), f);
});

test("empty results name the filter in the way", () => {
  assert.deepEqual(blockingFilters(spots, { ...noFilters, area: "kalyani-nagar", budget: 500 }), ["area", "budget"]);
});

test("plan totals, text and map links", () => {
  const five = ["cafe-goodluck", "pashan-lake", "malaka-spice", "balewadi-high-street", "vetal-tekdi"].map((slug) => spots.find((s) => s.slug === slug)!);
  assert.equal(totalBudget(five.slice(0, 2)), 500);
  const url = new URL(routeMapUrl(five));
  assert.equal(url.searchParams.get("waypoints")!.split("|").length, 3);
  assert.match(url.searchParams.get("destination")!, /^Balewadi High Street/);
  assert.equal(new URL(routeMapUrl(five.slice(0, 1))).searchParams.get("waypoints"), null);
  assert.match(planText(five, "x"), /first 4 stops/);
});

test("two-stop evenings are real, close together and match their mood", () => {
  for (const { mood, stops } of evenings) {
    const [a, b] = stops.map((slug) => spots.find((s) => s.slug === slug)!);
    const name = `${mood}: ${stops.join(" > ")}`;
    assert.ok(a && b && a !== b && !a.placeholder && !b.placeholder, name);
    assert.ok(a.moods.includes(mood) || b.moods.includes(mood), name);
    assert.ok(etaMinutes(distanceKm(a, b)) <= 20, name);
  }
});

test("seed data is complete and every reference resolves", () => {
  const slugs = new Set(spots.map((s) => s.slug));
  assert.equal(spots.length, 16);
  assert.equal(slugs.size, 16);
  assert.equal(routes.length, 4);
  assert.equal(posts.length, 3);
  for (const a of areas) assert.ok(spots.some((s) => s.area === a.slug), a.slug);
  for (const s of spots) {
    assert.ok(distanceKm(s, areas.find((a) => a.slug === s.area)!) < 4, `${s.slug} is far from its area`);
  }
  for (const slug of routes.flatMap((r) => r.stops)) assert.ok(slugs.has(slug), slug);
  for (const p of posts) {
    assert.ok(slugs.has(p.coverSpot));
    for (const b of p.body) if ("spot" in b) assert.ok(slugs.has(b.spot), b.spot);
  }
});
