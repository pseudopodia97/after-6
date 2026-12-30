"use client";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { rupees, totalBudget } from "@/lib/plan";
import type { Spot } from "@/lib/types";
import { Icon } from "./Icon";
import { SpotPoster } from "./SpotPoster";

// 0 is a blank Reel tile, any other number is a photo.
const wall: number[][] = [
  [0, 6, 0, 2, 4, 0, 3],
  [5, 0, 1, 0, 6, 0, 7],
  [0, 8, 0, 9, 0, 10, 1],
  [0, 0, 11, 0, 3, 5, 0],
  [0, 4, 3, 12, 0, 8, 6],
  [7, 0, 0, 7, 9, 0, 11],
];
const blanks = ["bg-tile", "bg-amber", "bg-tile-light"];

/** Decorative. A wall of saved Reels lying flat, with two phones lifted off it. */
export function HeroScene({ photos, front, stops }: { photos: Spot[]; front: Spot; stops: Spot[] }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const slide = useTransform(scrollY, [0, 900], [0, still ? 0 : -140]);

  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[25rem] text-ink select-none xl:inset-y-0 xl:left-[38%] xl:h-auto">
        <div className="absolute top-[76%] left-[58%] [perspective:1500px] xl:top-1/2 xl:left-[111%]">
          <motion.div style={{ y: slide }}>
            <div className="hero-wall grid w-[62rem] grid-cols-7 gap-4 xl:w-[92rem] xl:gap-6">
              {wall.flat().map((cell, i) => {
                const spot = cell ? photos[(cell - 1) % photos.length] : null;
                return (
                  <span key={i} className={`tile relative grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl ${spot ? "bg-ink" : blanks[i % 3]}`}>
                    {spot?.photo ? <Image src={spot.photo.src} alt="" fill sizes="220px" style={{ objectPosition: spot.photo.focus }} className="object-cover" /> : (
                      <svg viewBox="0 0 24 24" className="w-1/4 fill-ink/35"><path d="M6 3.500v17l14-8.500z" /></svg>
                    )}
                  </span>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ y: 40, rotate: 4 }} animate={{ y: 0, rotate: 13 }} transition={{ type: "spring", stiffness: 90, damping: 14 }} className="phone absolute top-4 left-[46%] md:left-[52%] w-[11.5rem] xl:top-[17%] xl:left-[53%] xl:w-[17.5rem]">
          <div className="flex h-full flex-col bg-cream px-3 pt-6 pb-3 xl:px-4 xl:pt-9 xl:pb-4">
            <p className="font-display text-xl leading-none font-extrabold tracking-tight xl:text-3xl">Saved tonight</p>
            <ol className="mt-3 xl:mt-5">
              {stops.map((s) => (
                <li key={s.slug} className="flex items-center gap-2 border-t-2 border-ink py-1.5 xl:gap-3 xl:py-2.5">
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md xl:h-14 xl:w-14"><SpotPoster spot={s} sizes="56px" decorative /></span>
                  <span className="text-xs leading-tight font-bold xl:text-base">{s.name}<span className="block font-medium">{rupees(s.budgetForTwo)}</span></span>
                </li>
              ))}
            </ol>
            <p className="mt-auto text-right font-display text-3xl leading-none font-extrabold tracking-tight xl:text-5xl">{rupees(totalBudget(stops))}</p>
            <p className="mt-1 text-right text-xs font-medium xl:text-sm">roughly, for two</p>
            <div className="mt-2 flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-ink text-xs font-bold text-white xl:mt-4 xl:h-11 xl:text-sm"><Icon name="send" size={15} />Send on WhatsApp</div>
          </div>
        </motion.div>

        <motion.div initial={{ y: 60, rotate: 0 }} animate={{ y: 0, rotate: -9 }} transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.08 }} className="phone absolute top-12 left-[4%] md:left-[18%] w-[11.5rem] xl:top-[13%] xl:left-[13%] xl:w-[18rem]">
          <SpotPoster spot={front} sizes="300px" eager decorative />
          <div className="absolute top-1/3 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-ink/70 xl:h-16 xl:w-16"><svg viewBox="0 0 24 24" className="w-1/2 fill-white"><path d="M6 3.500v17l14-8.500z" /></svg></div>
          <div className="absolute bottom-14 left-3 rounded-lg bg-yellow px-3 py-2 font-display leading-tight font-extrabold tracking-tight xl:bottom-20 xl:left-4 xl:px-4 xl:py-3">
            <span className="block text-lg xl:text-3xl">{front.name}</span>
            <span className="text-sm xl:text-xl">about {rupees(front.budgetForTwo)} for two</span>
          </div>
          <div className="absolute inset-x-3 bottom-7 h-1 rounded-full bg-white/40 xl:inset-x-4 xl:bottom-10"><div className="h-full w-2/5 rounded-full bg-white" /></div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
