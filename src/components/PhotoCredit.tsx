import type { Spot } from "@/lib/types";

export function PhotoCredit({ spot }: { spot: Spot }) {
  const credit = spot.photo?.credit;
  if (!credit) return null;
  return <a href={credit.url} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-2">Photo: {credit.by}, {credit.license}</a>;
}
