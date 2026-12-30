"use client";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { areas } from "@/data/areas";
import { MAX_MAP_STOPS, planText, routeMapUrl, rupees, totalBudget, whatsappUrl } from "@/lib/plan";
import { clearSaved, toggleSaved, useIsPersisted, useSaved } from "@/lib/saved";
import type { Spot } from "@/lib/types";
import { Icon } from "./Icon";
import { SpotPoster } from "./SpotPoster";

export function SavedDrawer({ spots }: { spots: Spot[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const saved = useSaved();
  const persisted = useIsPersisted();
  const pathname = usePathname();
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle");
  // Slugs that no longer exist in the data are skipped.
  const stops = saved.flatMap((slug) => spots.find((s) => s.slug === slug) ?? []);
  const text = planText(stops, site.name);
  const close = () => ref.current?.close();

  useEffect(() => ref.current?.close(), [pathname]);
  useEffect(() => setCopy("idle"), [saved]);

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(text);
      setCopy("done");
    } catch {
      setCopy("manual"); // Instagram’s browser can block the clipboard.
    }
  }

  return (
    <dialog ref={ref} id="saved" aria-labelledby="saved-title" className="sheet" onClick={(e) => e.target === e.currentTarget && close()} onClose={() => setCopy("idle")}>
      <div className="flex max-h-[inherit] flex-col md:h-full">
        <div className="flex items-center justify-between gap-4 border-b-[2.5px] border-ink px-5 py-4">
          <h2 id="saved-title" className="text-3xl">Saved tonight</h2>
          <button type="button" onClick={close} aria-label="Close" className="btn w-12 !px-0"><Icon name="close" /></button>
        </div>

        {stops.length === 0 ? (
          <div className="px-5 pt-8 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
            <p className="font-display text-2xl leading-tight font-extrabold tracking-tight">Nothing here yet.</p>
            <p className="mt-2">Tap the bookmark on a card and it lands here, with the bill added up.</p>
            <Link href="/#cards" onClick={close} className="btn btn-yellow mt-6">Find a spot</Link>
          </div>
        ) : (
          <>
            <MotionConfig reducedMotion="user">
              <ol className="min-h-0 flex-1 overflow-x-clip overflow-y-auto overscroll-contain px-5 py-4">
                <AnimatePresence initial={false}>
                  {stops.map((s) => (
                    <motion.li key={s.slug} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 80 }} transition={{ duration: 0.2 }} className="mb-3 flex items-center gap-3 rounded-2xl border-[2.5px] border-ink bg-white p-2">
                      <span className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 border-ink"><SpotPoster spot={s} sizes="56px" decorative /></span>
                      <span className="min-w-0 flex-1">
                        <Link href={`/spot/${s.slug}`} onClick={close} className="font-bold hover:underline">{s.name}</Link>
                        <span className="label block">{areas.find((a) => a.slug === s.area)!.name}, {rupees(s.budgetForTwo)}</span>
                      </span>
                      <button type="button" aria-label={`Remove ${s.name}`} onClick={() => toggleSaved(s.slug)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-cream"><Icon name="close" size={18} /></button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                <li className="list-none"><button type="button" onClick={clearSaved} className="link min-h-11">Clear all</button></li>
              </ol>
            </MotionConfig>

            <div className="border-t-[2.5px] border-ink bg-white px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <p className="flex items-baseline justify-between gap-3" aria-live="polite">
                <span className="font-bold">Roughly, for two</span>
                <span className="font-display text-4xl leading-none font-extrabold tracking-tight">{rupees(totalBudget(stops))}</span>
              </p>
              {!persisted && <p className="mt-2 text-sm">This browser won’t store your list, so it disappears when you close the tab. Send it to yourself.</p>}
              {stops.length > MAX_MAP_STOPS && <p className="mt-2 text-sm">Google Maps takes {MAX_MAP_STOPS} stops from a phone, so the route opens with your first {MAX_MAP_STOPS}.</p>}
              <div className="mt-4 grid grid-cols-2 gap-3 pr-1">
                <a className="btn btn-yellow col-span-2" href={whatsappUrl(text)} target="_blank" rel="noopener noreferrer"><Icon name="send" />Send on WhatsApp</a>
                <a className="btn !px-3" href={routeMapUrl(stops)} target="_blank" rel="noopener noreferrer"><Icon name="route" />Open route</a>
                <button type="button" className="btn !px-3" onClick={copyPlan}><Icon name={copy === "done" ? "check" : "copy"} />{copy === "done" ? "Copied" : "Copy plan"}</button>
              </div>
              <p role="status" className="sr-only">{copy === "done" ? "Plan copied" : ""}</p>
              {copy === "manual" && (
                <label className="mt-4 block text-sm font-bold">
                  This browser blocked copying. Press and hold to copy it yourself:
                  <textarea readOnly autoFocus value={text} onFocus={(e) => e.target.select()} className="field mt-2 h-28 !font-normal" />
                </label>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
