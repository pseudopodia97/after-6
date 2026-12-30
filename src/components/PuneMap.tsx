import { areas } from "@/data/areas";
import { MAP, mapPaths, project } from "@/data/map";
import type { AreaSlug, LatLng, Spot } from "@/lib/types";

// Which side of its dot each name sits on, so neighbours don't collide.
const leftSide: AreaSlug[] = ["prabhat-road", "kothrud", "viman-nagar", "kalyani-nagar", "fc-road"];
const pct = (at: LatLng) => {
  const { x, y } = project(at);
  return { left: `${(x / MAP.width) * 100}%`, top: `${(y / MAP.height) * 100}%` };
};

/** Pushes overlapping pins apart. Returns positions in map units. */
function spread(points: { x: number; y: number }[], gap = 76) {
  const out = points.map((p) => ({ ...p }));
  for (let pass = 0; pass < 40; pass++)
    for (let i = 0; i < out.length; i++)
      for (let j = i + 1; j < out.length; j++) {
        const dx = out[j].x - out[i].x || 0.1, dy = out[j].y - out[i].y || 0.1, d = Math.hypot(dx, dy);
        if (d >= gap) continue;
        const push = (gap - d) / 2 / d;
        out[i].x -= dx * push; out[i].y -= dy * push; out[j].x += dx * push; out[j].y += dy * push;
      }
  return out;
}

type Props = { from: LatLng; closest: Spot[]; selected: AreaSlug | null; onPick: (area: AreaSlug) => void };

export function PuneMap({ from, closest, selected, onPick }: Props) {
  const origin = project(from);
  const onMap = origin.x > 0 && origin.x < MAP.width && origin.y > 0 && origin.y < MAP.height;
  const pins = spread([origin, ...closest.map(project)]).slice(1);
  return (
    <div className="relative overflow-hidden border-y-[2.5px] border-ink bg-blush xl:rounded-[1.75rem] xl:border-[2.5px]" style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}>
      <svg aria-hidden viewBox={`0 0 ${MAP.width} ${MAP.height}`} className="absolute inset-0 h-full w-full overflow-hidden" fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={mapPaths.primary} stroke="var(--color-white)" strokeWidth="5" />
        <path d={mapPaths.trunk} stroke="var(--color-white)" strokeWidth="10" />
        <path d={mapPaths.water} fill="var(--color-river)" />
        <path d={mapPaths.river} stroke="var(--color-river)" strokeWidth="15" />
        {onMap && pins.map((p, i) => <path key={closest[i].slug} d={`M${origin.x} ${origin.y}L${p.x} ${p.y}`} stroke="var(--color-ink)" strokeWidth="4" strokeDasharray="1 10" />)}
        {areas.map((a) => { const p = project(a); return <circle key={a.slug} cx={p.x} cy={p.y} r="6" fill="var(--color-ink)" />; })}
        {onMap && <circle cx={origin.x} cy={origin.y} r="15" fill="var(--color-ink)" stroke="var(--color-yellow)" strokeWidth="7" />}
      </svg>
      <div className="max-xl:hidden" role="group" aria-label="Pick your area on the map">
        {areas.map((a) => {
          const left = leftSide.includes(a.slug), on = selected === a.slug;
          return (
            <button key={a.slug} type="button" aria-pressed={on} onClick={() => onPick(a.slug)} style={pct(a)}
              className={`absolute flex min-h-11 -translate-y-1/2 items-center text-[0.9375rem] font-bold whitespace-nowrap ${left ? "-translate-x-full pr-4" : "pl-4"}`}>
              <span className={`rounded-md px-1.5 py-0.5 ${on ? "bg-ink text-white" : "hover:bg-yellow"}`}>{a.name}</span>
            </button>
          );
        })}
      </div>
      <ol aria-hidden className="pointer-events-none">
        {pins.map((p, i) => (
          <li key={closest[i].slug} style={{ left: `${(p.x / MAP.width) * 100}%`, top: `${(p.y / MAP.height) * 100}%` }} className="absolute grid h-7 w-7 -translate-1/2 place-items-center rounded-full border-[2.5px] border-ink bg-yellow font-display text-sm font-extrabold xl:h-10 xl:w-10 xl:text-xl">{i + 1}</li>
        ))}
      </ol>
    </div>
  );
}
