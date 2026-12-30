"use client";
import { AnimatePresence, motion, MotionConfig, useInView } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { budgets, moods } from "@/data/areas";
import { distanceKm, etaMinutes } from "@/lib/geo";
import { routeMapUrl, rupees, totalBudget } from "@/lib/plan";
import type { Mood, Spot, TwoStop } from "@/lib/types";
import { Icon } from "./Icon";
import { SaveAllButton } from "./SaveButton";
import { SpotPoster } from "./SpotPoster";

// Which photo stands for each mood, and how its card sits in the hand.
const hand: { mood: Mood; cover: string; rotate: number; y: number }[] = [
  { mood: "fresh-air", cover: "vetal-tekdi", rotate: -6, y: 14 },
  { mood: "quiet", cover: "osho-teerth-park", rotate: -4, y: 4 },
  { mood: "romantic", cover: "baner-hill", rotate: 1, y: 0 },
  { mood: "hungry", cover: "malaka-spice", rotate: 5, y: 6 },
  { mood: "loud", cover: "phoenix-marketcity", rotate: 6, y: 16 },
];
const spring = { type: "spring", stiffness: 260, damping: 22 } as const;

export function SurpriseUs({ spots, evenings }: { spots: Spot[]; evenings: TwoStop[] }) {
  const [mood, setMood] = useState<Mood>("fresh-air");
  const [budget, setBudget] = useState<number | null>(null);
  const [pick, setPick] = useState(evenings[0]);
  const fan = useRef<HTMLDivElement>(null);
  const ticket = useRef<HTMLDivElement>(null);
  const open = useInView(fan, { once: true, amount: 0.4 });

  const bySlug = (slug: string) => spots.find((s) => s.slug === slug)!;
  const affordable = evenings.filter((e) => !budget || totalBudget(e.stops.map(bySlug)) <= budget);
  const pool = affordable.filter((e) => e.mood === mood);
  const current = pool.includes(pick) ? pick : pool[0];
  const stops = current?.stops.map(bySlug) ?? [];
  const moodName = moods.find((m) => m.slug === mood)!.name;

  const next = () => setPick(pool[(pool.indexOf(current) + 1) % pool.length]);

  function surprise() {
    const others = affordable.filter((e) => e !== current);
    const chosen = others[Math.floor(Math.random() * others.length)];
    if (!chosen) return;
    setMood(chosen.mood);
    setPick(chosen);
    ticket.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-16">
        <div>
          <h2 className="h2">What kind of evening?</h2>
          <p className="mt-4 max-w-[32rem] text-lg">Tap a card and we’ll deal you two stops, one after the other.</p>
        </div>
        <fieldset className="md:justify-self-end">
          <legend className="mb-3 font-bold">Spend for two, both stops</legend>
          <div className="flex flex-wrap gap-2.5">
            {budgets.map((b) => {
              const on = budget === b;
              return <button key={b} type="button" className="chip" aria-pressed={on} onClick={() => setBudget(on ? null : b)}>{on && <Icon name="check" size={16} />}Up to {rupees(b)}</button>;
            })}
          </div>
        </fieldset>
      </div>

      <div ref={fan} role="group" aria-label="Mood" className="rail -mx-5 mt-4 px-7 pt-8 pb-12 md:mx-0 md:mt-8 md:justify-center md:overflow-visible md:pb-14">
        {hand.map(({ mood: m, cover, rotate, y }, i) => {
          const on = m === mood;
          return (
            <motion.button
              key={m} type="button" aria-pressed={on} onClick={() => setMood(m)}
              initial={{ rotate: 0, y: 24 }}
              animate={on ? { rotate: 0, y: -14 } : open ? { rotate, y } : { rotate: 0, y: 24 }}
              whileHover={{ rotate: 0, y: -14 }} whileTap={{ scale: 0.96 }}
              transition={{ ...spring, delay: open ? 0 : i * 0.05 }}
              className={`relative w-[9.25rem] shrink-0 rounded-2xl border-[2.5px] border-ink p-2 text-left shadow-[4px_4px_0_var(--hard)] hover:z-20 focus-visible:z-20 lg:w-[14rem] lg:p-2.5 ${i ? "-ml-2" : ""} ${on ? "z-10 bg-yellow" : "bg-white"}`}
            >
              <span className="block aspect-[4/5] overflow-hidden rounded-lg"><SpotPoster spot={bySlug(cover)} sizes="(min-width: 64rem) 224px, 148px" decorative /></span>
              <span className="flex min-h-[3.25rem] items-center justify-between gap-1 pr-1 pl-3 pt-2 font-display text-lg leading-none font-extrabold tracking-tight lg:min-h-16 lg:text-2xl">{moods.find((x) => x.slug === m)!.name}{on && <Icon name="check" size={18} />}</span>
            </motion.button>
          );
        })}
      </div>

      <div ref={ticket} className="relative mx-auto max-w-[56rem] scroll-mb-8">
        <p role="status" className="sr-only">{current ? `${moodName}: ${stops[0].name}, then ${stops[1].name}` : ""}</p>
        <AnimatePresence mode="popLayout" initial={false}>
          {current ? (
            <motion.article
              key={current.mood + current.stops.join()}
              initial={{ y: -70, rotate: 7, opacity: 0 }} animate={{ y: 0, rotate: evenings.indexOf(current) % 2 ? 1.25 : -1.25, opacity: 1 }} exit={{ x: -160, rotate: -12, opacity: 0 }} transition={spring}
              className="panel panel-lg relative grid md:grid-cols-[minmax(0,1fr)_18rem]"
            >
              <div className="p-5 md:p-8">
                <h3 className="text-[1.75rem] md:text-4xl">{stops[0].name}, then {stops[1].name}</h3>
                <ol className="mt-5 grid grid-cols-2 gap-3 md:mt-6 md:gap-5">
                  {stops.map((s, i) => (
                    <li key={s.slug}>
                      <Link href={`/spot/${s.slug}`} className="group block">
                        <span className="block aspect-[4/3] overflow-hidden rounded-xl"><SpotPoster spot={s} sizes="(min-width: 48rem) 260px, 45vw" decorative /></span>
                        <span className="mt-2.5 block leading-tight font-bold group-hover:underline md:text-lg">{s.name}</span>
                      </Link>
                      <span className="mt-1 block text-sm leading-snug md:text-base">{i ? `About ${etaMinutes(distanceKm(stops[0], s))} min on` : "Start here"}, {rupees(s.budgetForTwo)}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="relative flex flex-col gap-3 border-t-[2.5px] border-dashed border-ink p-5 md:border-t-0 md:border-l-[2.5px] md:p-6">
                <span aria-hidden className="notch top-[-0.6rem] -left-[0.6rem] -rotate-90 md:top-[-2.5px] md:left-[-1rem] md:rotate-0" />
                <span aria-hidden className="notch top-[-0.6rem] -right-[0.6rem] rotate-90 md:top-auto md:right-auto md:bottom-[-2.5px] md:left-[-1rem] md:rotate-180" />
                <p className="md:mb-auto"><span className="font-display text-5xl leading-none font-extrabold tracking-tight md:block md:text-6xl">{rupees(totalBudget(stops))}</span> <span className="whitespace-nowrap">roughly, for two</span></p>
                <a className="btn btn-yellow !px-3" href={routeMapUrl(stops)} target="_blank" rel="noopener noreferrer"><Icon name="route" />Open in Google Maps</a>
                <SaveAllButton slugs={current.stops} />
                {pool.length > 1 && <button type="button" className="link inline-flex min-h-11 items-center justify-center gap-2" onClick={next}><Icon name="shuffle" size={18} />Deal another</button>}
              </div>
            </motion.article>
          ) : (
            <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="panel p-6 md:p-8">
              <h3 className="text-2xl">No “{moodName}” pair under {rupees(budget!)}.</h3>
              <button type="button" className="btn btn-yellow mt-5" onClick={() => setBudget(null)}><Icon name="close" size={16} />Drop the limit</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <button type="button" className="btn btn-yellow !min-h-14 !px-7 text-lg" disabled={affordable.length < 2} onClick={surprise}><Icon name="shuffle" />Surprise us tonight</button>
        <Link href={`/?mood=${mood}#cards`} className="link inline-flex min-h-11 items-center">See every “{moodName}” spot</Link>
      </div>
    </MotionConfig>
  );
}
