import type { Metadata } from "next";
import Link from "next/link";
import { HeroPicker, Nearby } from "@/components/AreaPicker";
import { Band, BandHeading } from "@/components/Band";
import { CoupleDoodle } from "@/components/CoupleDoodle";
import { HeroScene } from "@/components/HeroScene";
import { PostCard } from "@/components/PostCard";
import { RouteRow } from "@/components/RouteRow";
import { SpotBrowser } from "@/components/SpotBrowser";
import { SpotPoster } from "@/components/SpotPoster";
import { SurpriseUs } from "@/components/SurpriseUs";
import { site } from "@/config/site";
import { areas, budgets } from "@/data/areas";
import { rupees } from "@/lib/plan";
import { getEvenings, getPosts, getRoutes, getSpots } from "@/lib/repository";
import type { Spot } from "@/lib/types";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [spots, routes, posts, evenings] = await Promise.all([getSpots(), getRoutes(), getPosts(), getEvenings()]);
  const bySlug = (slug: string) => spots.find((s) => s.slug === slug) as Spot;
  const sample = bySlug("marz-o-rin");
  const late = spots.filter((s) => s.openLate && !s.placeholder);
  const priced = spots.filter((s) => !s.placeholder);
  const steps = [...budgets, Math.max(...priced.map((s) => s.budgetForTwo))].map((limit, i, all) => ({
    limit,
    adds: priced.filter((s) => s.budgetForTwo <= limit && s.budgetForTwo > (all[i - 1] ?? -1)),
  })).filter((step) => step.adds.length);

  return (
    <>
      <section className="relative overflow-hidden bg-yellow">
        <HeroScene photos={spots.filter((s) => s.photo)} front={bySlug("baner-hill")} stops={routes[1].stops.map(bySlug)} />
        <div className="wrap relative pt-10 pb-[27rem] xl:flex xl:min-h-[47rem] xl:items-center xl:pt-12 xl:pb-24">
          <div className="max-w-[33rem] xl:w-[33rem]">
            <h1 className="h1">Stuck at 6 PM?</h1>
            <p className="mt-4 mb-6 max-w-[28rem] text-lg md:mt-6 md:mb-8 md:text-xl">Pick your side of Pune and find somewhere for tonight, with a rough bill for two.</p>
            <HeroPicker />
          </div>
        </div>
      </section>

      <Band id="nearby" colour="cream" tab="Nearby"><Nearby spots={spots} /></Band>

      <Band id="cards" colour="white" tab="Cards">
        <BandHeading title={`${spots.length} places for tonight`}>Prices are for two people, not each.</BandHeading>
        <SpotBrowser spots={spots} />
      </Band>

      <Band id="surprise" colour="blush" tab="Surprise us"><SurpriseUs spots={spots} evenings={evenings} /></Band>

      <Band id="routes" colour="charcoal" tab="Routes" darkSeam>
        <h2 className="h1 mb-10 md:mb-16">Three stops, one evening</h2>
        {routes.map((r) => <RouteRow key={r.slug} route={r} stops={r.stops.map(bySlug)} />)}
      </Band>

      <Band id="budget" colour="mint" tab="Budget" darkSeam>
        <h2 className="h2 mb-8 md:mb-12">What two people spend</h2>
        <ul>
          {steps.map(({ limit, adds }) => (
            <li key={limit} className="grid gap-x-10 gap-y-3 border-t-[2.5px] border-ink py-6 md:grid-cols-[20rem_minmax(0,1fr)] md:py-8">
              <h3 className="!leading-none"><span className="mr-1 text-xl md:block">Up to </span><span className="text-5xl md:text-7xl">{rupees(limit)}</span></h3>
              <ul className="flex flex-wrap items-center gap-x-6 self-end">
                {adds.map((s) => <li key={s.slug}><Link href={`/spot/${s.slug}`} className="flex min-h-11 items-center text-lg font-bold underline decoration-2 underline-offset-4 hover:bg-yellow md:text-xl">{s.name}</Link></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="late" colour="indigo" tab="Late" darkSeam>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-20">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl order-last md:-mt-44 md:aspect-auto md:min-h-[40rem]"><SpotPoster spot={bySlug("phoenix-marketcity")} sizes="(min-width: 48rem) 352px, 100vw" /></div>
          <div className="self-center">
            <h2 className="text-xl">Usually open late. Call before you cross the city.</h2>
            <ul className="mt-6">
              {late.map((s) => (
                <li key={s.slug}>
                  <Link href={`/spot/${s.slug}`} className="group flex flex-wrap items-baseline justify-between gap-x-6 py-2.5">
                    <span className="font-display text-[2.125rem] leading-none font-extrabold tracking-[-0.03em] group-hover:text-yellow md:text-[3.25rem]">{s.name}</span>
                    <span className="text-base">{areas.find((a) => a.slug === s.area)!.name}, {rupees(s.budgetForTwo)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band id="how" colour="white" tab="How it works" darkSeam>
        <div className="grid items-center gap-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <h2 className="h2">We write down the useful bits</h2>
            <p className="mt-8 font-display text-[1.75rem] leading-[1.45] font-extrabold tracking-tight md:text-[2.375rem] md:leading-[1.45]">
              “Cold coffee and sandwiches at <span className="marker"><span className="whitespace-nowrap">Marz-O-Rin</span>, MG Road</span>. The two of us spent <span className="marker">about ₹400</span>. Go <span className="marker">early in the evening</span>, and ask for the balcony.”
            </p>
            <p className="mt-6 text-sm">A sample caption, written for this page.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[25rem] pr-10 pb-6">
            <div className="aspect-[4/5] -rotate-3 overflow-hidden rounded-3xl"><SpotPoster spot={sample} sizes="(min-width: 48rem) 360px, 90vw" /></div>
            <dl className="absolute right-0 bottom-0 w-56 space-y-3 text-white">
              {[["Place", "Marz-O-Rin", ""], ["For two", "about ₹400", "-translate-x-8"], ["When", "early evening", ""]].map(([term, value, shift]) => (
                <div key={term} className={`rounded-xl bg-ink px-4 py-3 ${shift}`}><dt className="text-sm text-yellow">{term}</dt><dd className="text-lg leading-tight font-bold">{value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </Band>

      <Band id="blog" colour="cream" tab="Blog">
        <h2 className="h2 mb-10">Read before you go</h2>
        <div className="grid gap-14 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-16">
          {posts.slice(0, 1).map((p) => <PostCard key={p.slug} post={p} cover={bySlug(p.coverSpot)} lead />)}
          <div className="space-y-14 md:space-y-10">{posts.slice(1).map((p) => <PostCard key={p.slug} post={p} cover={bySlug(p.coverSpot)} />)}</div>
        </div>
      </Band>

      <Band id="honest" colour="yellow" tab="Honest bit">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:gap-16">
          <div>
            <h2 className="h2">Check before you go</h2>
            <p className="mt-5 text-lg">Prices are our best guess and hours change. Distances are straight lines, stretched a little to behave like roads.</p>
            <p className="mt-4 text-lg">If a card is wrong, tell us and we’ll fix it.</p>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-7 !min-h-14 !px-7">Tell us on Instagram</a>
          </div>
          <figure>
            <CoupleDoodle className="h-auto w-full" />
            <figcaption className="mt-3">The two of us, with snacks.</figcaption>
          </figure>
        </div>
      </Band>
    </>
  );
}
