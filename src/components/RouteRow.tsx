import Link from "next/link";
import { distanceKm, etaMinutes } from "@/lib/geo";
import { routeMapUrl, rupees, totalBudget } from "@/lib/plan";
import type { EveningRoute, Spot } from "@/lib/types";
import { Icon } from "./Icon";
import { SaveAllButton } from "./SaveButton";
import { SpotPoster } from "./SpotPoster";

export function RouteRow({ route, stops }: { route: EveningRoute; stops: Spot[] }) {
  return (
    <article className="grid gap-6 border-t-[2.5px] border-cream pt-6 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] md:gap-12 md:pt-8 md:pb-16">
      <div className="contents md:flex md:flex-col">
        <div>
        <h3 className="text-[2rem] md:text-[2.75rem]">{route.title}</h3>
        <p className="mt-3 max-w-[24rem] text-lg">{route.blurb}</p>
        <p className="mt-5"><span className="font-display text-5xl leading-none font-extrabold tracking-tight text-yellow md:text-6xl">{rupees(totalBudget(stops))}</span> <span className="ml-1 whitespace-nowrap">roughly, for two</span></p>
        </div>
        <div className="order-last flex flex-wrap gap-3 md:mt-auto">
          <a className="btn btn-yellow grow md:grow-0" href={routeMapUrl(stops)} target="_blank" rel="noopener noreferrer"><Icon name="route" />Open in Google Maps<span className="sr-only">: {route.title}</span></a>
          <SaveAllButton slugs={route.stops} />
        </div>
      </div>
      <ol className="grid grid-cols-3 gap-2 md:gap-4">
        {stops.map((s, i) => (
          <li key={s.slug} className={["", "md:mt-8", "md:mt-16"][i]}>
            <Link href={`/spot/${s.slug}`} className="group block">
              <span className="block aspect-[3/4] overflow-hidden rounded-xl md:rounded-2xl"><SpotPoster spot={s} sizes="(min-width: 48rem) 240px, 33vw" decorative /></span>
              <span className="mt-3 block font-display text-base leading-tight font-extrabold tracking-tight group-hover:underline md:text-xl">{s.name}</span>
            </Link>
            <span className="mt-1 block text-sm leading-snug md:text-base">{i === 0 ? "Start here" : `${etaMinutes(distanceKm(stops[i - 1], s))} min on`}, {rupees(s.budgetForTwo)}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
