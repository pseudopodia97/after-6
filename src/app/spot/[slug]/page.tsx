import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Band } from "@/components/Band";
import { Icon } from "@/components/Icon";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SaveButton } from "@/components/SaveButton";
import { SpotCard, Unchecked } from "@/components/SpotCard";
import { SpotPoster } from "@/components/SpotPoster";
import { areas, moods } from "@/data/areas";
import { nearest } from "@/lib/geo";
import { rupees, spotMapUrl } from "@/lib/plan";
import { getSpot, getSpots } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = async () => (await getSpots()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const spot = await getSpot((await params).slug);
  if (!spot) return {};
  const area = areas.find((a) => a.slug === spot.area)!.name;
  return {
    title: `${spot.name}, ${area}`,
    openGraph: spot.photo && { images: [spot.photo.src] },
    description: `${spot.take} About ${rupees(spot.budgetForTwo)} for two.`,
    alternates: { canonical: `/spot/${spot.slug}` },
    robots: spot.placeholder ? { index: false } : undefined,
  };
}

export default async function SpotPage({ params }: Props) {
  const spot = await getSpot((await params).slug);
  if (!spot) notFound();
  const area = areas.find((a) => a.slug === spot.area)!;
  const others = nearest(spot, (await getSpots()).filter((s) => s.slug !== spot.slug && !s.placeholder)).slice(0, 3);
  const facts = [
    ["Area", area.name],
    ["Budget for two", `About ${rupees(spot.budgetForTwo)}`],
    ["Good for", spot.moods.map((m) => moods.find((x) => x.slug === m)!.name).join(", ")],
    ["Late?", spot.openLate ? "Usually runs late" : "Better earlier"],
  ];

  return (
    <>
      <Band colour={area.tone}>
        <div className="-mt-10 grid gap-8 md:-mt-14 md:grid-cols-[26rem_minmax(0,1fr)] md:gap-16">
          <div className="panel panel-lg mx-auto aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
            <SpotPoster spot={spot} sizes="(min-width: 48rem) 416px, 100vw" eager />
          </div>
          <div className="self-center">
            <h1 className="h1">{spot.name}</h1>
            <p className="mt-5 max-w-[36rem] text-xl">{spot.take}</p>
            <dl className="mt-8 max-w-[36rem] border-t-[2.5px] border-ink">
              {facts.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-6 border-b-[2.5px] border-ink py-3">
                  <dt>{term}</dt><dd className="text-right font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-[36rem]"><strong>Heads up:</strong> {spot.headsUp}</p>
            {spot.needsVerification && <div className="mt-3 [&_p]:!text-base [&_p]:!text-ink"><Unchecked spot={spot} /></div>}
            <PhotoCredit spot={spot} />
            {spot.reelUrl && <a className="link mt-4 inline-flex min-h-11 items-center" href={spot.reelUrl} target="_blank" rel="noopener noreferrer">Watch the Reel</a>}
            <div className="mt-8 hidden gap-4 md:flex">
              <a href={spotMapUrl(spot)} target="_blank" rel="noopener noreferrer" className="btn btn-ink"><Icon name="pin" />Open in Google Maps</a>
              <SaveButton slug={spot.slug} name={spot.name} />
            </div>
          </div>
        </div>
      </Band>
      <Band colour="white" tab="Also close">
        <h2 className="h2 mb-10">While you’re in the area</h2>
        <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
          {others.map(({ item, km }) => <li key={item.slug}><SpotCard spot={item} km={km} from={spot.name} /></li>)}
        </ul>
      </Band>
      <div className="sticky bottom-0 z-30 flex gap-3 border-t-[2.5px] border-ink bg-white px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] text-ink md:hidden">
        <a href={spotMapUrl(spot)} target="_blank" rel="noopener noreferrer" className="btn btn-yellow flex-1 !px-3">Open in Google Maps</a>
        <SaveButton slug={spot.slug} name={spot.name} />
      </div>
      <div aria-hidden className="h-8 bg-white" />
    </>
  );
}
