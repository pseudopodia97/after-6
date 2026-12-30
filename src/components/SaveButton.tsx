"use client";
import { openSaved, saveAll, toggleSaved, useSaved } from "@/lib/saved";
import { Icon } from "./Icon";

export function SaveButton({ slug, name, compact }: { slug: string; name: string; compact?: boolean }) {
  const on = useSaved().includes(slug);
  return (
    <button type="button" aria-pressed={on} aria-label={`Save ${name}`} onClick={() => toggleSaved(slug)} className={`btn ${on ? "btn-yellow" : ""} ${compact ? "w-12 shrink-0 !px-0" : ""}`}>
      <Icon name="bookmark" filled={on} />
      {!compact && (on ? "Saved" : "Save")}
    </button>
  );
}

export function SaveAllButton({ slugs }: { slugs: string[] }) {
  const saved = useSaved();
  const all = slugs.every((s) => saved.includes(s));
  return (
    <button type="button" className="btn grow md:grow-0" onClick={() => (all ? openSaved() : saveAll(slugs))}>
      <Icon name={all ? "check" : "bookmark"} />
      {all ? "Saved. See plan" : slugs.length === 2 ? "Save both" : "Save all three"}
    </button>
  );
}

export function OpenSavedButton() {
  const count = useSaved().length;
  return (
    <button type="button" onClick={openSaved} className="btn !min-h-11 !px-4 !py-1.5" aria-label={`Saved tonight, ${count} ${count === 1 ? "spot" : "spots"}`}>
      <Icon name="bookmark" filled={count > 0} size={18} />
      Saved
      <span className="min-w-6 rounded-full bg-ink px-1.5 py-0.5 font-mono text-xs text-white tabular-nums">{count}</span>
    </button>
  );
}
