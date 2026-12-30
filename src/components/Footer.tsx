import Link from "next/link";
import { site } from "@/config/site";
import { getAreas, getPosts, getSpots } from "@/lib/repository";
import { Band } from "./Band";
import { Logo } from "./Logo";

const item = "inline-flex min-h-11 items-center py-1.5 leading-snug hover:text-yellow hover:underline underline-offset-4";

export async function Footer() {
  const [areas, posts, spots] = await Promise.all([getAreas(), getPosts(), getSpots()]);
  const credits = spots.filter((s) => s.photo?.credit);
  return (
    <Band as="footer" colour="charcoal" tab="That’s us" darkSeam>
      <div className="grid gap-12 md:grid-cols-[1.2fr_1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><div className="inline-block rounded-full ring-[2.5px] ring-yellow"><Logo /></div><span className="font-bold">by {site.by}</span></div>
          <p className="mt-5 max-w-[22rem] text-lg">{site.tagline}</p>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={`${item} mt-3 font-bold text-yellow underline`}>{site.handle}</a>
        </div>
        <nav aria-label="Areas">
          <h2 className="mb-2 text-xl">Pick your side</h2>
          <ul className="grid grid-cols-2 gap-x-6">
            {areas.map((a) => <li key={a.slug}><Link className={item} href={`/?area=${a.slug}#cards`}>{a.name}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Blog">
          <h2 className="mb-2 text-xl">Read first</h2>
          <ul>{posts.map((p) => <li key={p.slug}><Link className={item} href={`/blog/${p.slug}`}>{p.title}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="mt-12 text-sm">
        <p>Budgets, hours and distances are approximate.</p>
        {credits.length > 0 && (
          <details className="mt-2">
            <summary className="inline-flex min-h-11 items-center underline underline-offset-4">Photo credits</summary>
            <ul className="columns-1 gap-8 pb-4 sm:columns-2 lg:columns-3">
              {credits.map((s) => <li key={s.slug}><a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={s.photo!.credit!.url} target="_blank" rel="noopener noreferrer">{s.name}: {s.photo!.credit!.by}, {s.photo!.credit!.license}</a></li>)}
            </ul>
          </details>
        )}
      </div>
      <p aria-hidden className="-mb-[6.1rem] h-[0.78em] overflow-hidden pb-[env(safe-area-inset-bottom)] font-display text-[25vw] leading-[0.95] font-extrabold tracking-[-0.06em] whitespace-nowrap text-yellow select-none md:-mb-[9.1rem] md:text-[min(25vw,22rem)]">{site.name}</p>
    </Band>
  );
}
