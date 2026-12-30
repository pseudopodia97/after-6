"use client";
import { useState } from "react";
import { areas } from "@/data/areas";
import type { AreaSlug, Spot } from "@/lib/types";
import { Band } from "./Band";
import { SpotCard } from "./SpotCard";
import { SpotPoster } from "./SpotPoster";

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Dev only. Edits live in this tab until you export them over src/data/spots.ts. */
export function StudioEditor({ initial }: { initial: Spot[] }) {
  const [spots, setSpots] = useState(initial);
  const [slug, setSlug] = useState(initial[0].slug);
  // Preview images by spot. Never exported: the export keeps the /spots/ path.
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const spot = spots.find((s) => s.slug === slug)!;
  const patch = (change: Partial<Spot>) => setSpots((all) => all.map((s) => (s.slug === slug ? { ...s, ...change } : s)));
  const [x, y] = (spot.photo?.focus ?? "50% 50%").split(" ").map((v) => parseInt(v));
  const setFocus = (nx: number, ny: number) => spot.photo && patch({ photo: { ...spot.photo, focus: `${nx}% ${ny}%` } });
  const shown: Spot = spot.photo && previews[slug] ? { ...spot, photo: { ...spot.photo, src: previews[slug] } } : spot;

  function choosePhoto(file: File | undefined) {
    if (!file) return;
    if (previews[slug]) URL.revokeObjectURL(previews[slug]);
    setPreviews({ ...previews, [slug]: URL.createObjectURL(file) });
    patch({ photo: { src: `/spots/${file.name}`, alt: spot.photo?.alt || spot.name, focus: "50% 50%" } });
  }

  const json = JSON.stringify(spots, null, 2);
  const ts = `import type { Spot } from "../lib/types.ts";\n\nexport const spots: Spot[] = ${json};\n`;

  return (
    <Band colour="mint">
      <h1 className="h2">Studio</h1>
      <p className="mt-3 max-w-[40rem]">Edits stay in this tab. Export the TS file over <code>src/data/spots.ts</code>, and copy photos into <code>public/spots/</code>.</p>
      <div className="mt-6 flex flex-wrap items-end gap-3">
        <label className="w-full max-w-xs font-bold">Spot
          <select className="field mt-1" value={slug} onChange={(e) => setSlug(e.target.value)}>{spots.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select>
        </label>
        <button type="button" className="btn btn-yellow" onClick={() => download("spots.ts", ts)}>Export TS</button>
        <button type="button" className="btn" onClick={() => download("spots.json", json)}>Export JSON</button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem_14rem]">
        <div className="grid content-start gap-4 font-bold sm:grid-cols-2">
          <label>Name<input className="field mt-1" value={spot.name} onChange={(e) => patch({ name: e.target.value })} /></label>
          <label>Area<select className="field mt-1" value={spot.area} onChange={(e) => patch({ area: e.target.value as AreaSlug })}>{areas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}</select></label>
          <label>Budget for two (₹)<input className="field mt-1" type="number" min={0} step={50} value={spot.budgetForTwo} onChange={(e) => patch({ budgetForTwo: Math.max(0, e.target.valueAsNumber || 0) })} /></label>
          <label>Reel link<input className="field mt-1" type="url" value={spot.reelUrl ?? ""} onChange={(e) => patch({ reelUrl: e.target.value || undefined })} /></label>
          <label>Latitude<input className="field mt-1" type="number" step="0.0001" value={spot.lat} onChange={(e) => Number.isFinite(e.target.valueAsNumber) && patch({ lat: e.target.valueAsNumber })} /></label>
          <label>Longitude<input className="field mt-1" type="number" step="0.0001" value={spot.lng} onChange={(e) => Number.isFinite(e.target.valueAsNumber) && patch({ lng: e.target.valueAsNumber })} /></label>
          <label className="sm:col-span-2">Our take<textarea className="field mt-1" rows={3} value={spot.take} onChange={(e) => patch({ take: e.target.value })} /></label>
          <label className="sm:col-span-2">Heads up<textarea className="field mt-1" rows={2} value={spot.headsUp} onChange={(e) => patch({ headsUp: e.target.value })} /></label>
          <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-ink" checked={spot.openLate} onChange={(e) => patch({ openLate: e.target.checked })} />Open late</label>
          <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-ink" checked={!spot.needsVerification} onChange={(e) => patch({ needsVerification: !e.target.checked })} />We checked this one</label>
          <label className="sm:col-span-2">Photo<input key={slug} className="field mt-1" type="file" accept="image/*" onChange={(e) => choosePhoto(e.target.files?.[0])} /></label>
          {spot.photo && (
            <>
              <label className="sm:col-span-2">Photo description<input className="field mt-1" value={spot.photo.alt} onChange={(e) => patch({ photo: { ...spot.photo!, alt: e.target.value } })} /></label>
              <label>Crop, left to right<input className="mt-3 w-full accent-ink" type="range" value={x} onChange={(e) => setFocus(e.target.valueAsNumber, y)} /></label>
              <label>Crop, top to bottom<input className="mt-3 w-full accent-ink" type="range" value={y} onChange={(e) => setFocus(x, e.target.valueAsNumber)} /></label>
              <button type="button" className="btn sm:col-span-2" onClick={() => patch({ photo: undefined })}>Remove photo</button>
            </>
          )}
        </div>
        <div><p className="mb-3 font-bold">Card, 4:3</p><SpotCard spot={shown} /></div>
        <div><p className="mb-3 font-bold">Tall, 9:16</p><div className="panel aspect-[9/16] overflow-hidden"><SpotPoster spot={shown} sizes="224px" /></div></div>
      </div>
    </Band>
  );
}
