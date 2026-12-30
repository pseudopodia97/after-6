/** The two of us, drawn from our Instagram picture. Swap the contents if we get a hand-drawn one. */
export function CoupleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg role="img" aria-label="Doodle of the two of us in sunglasses, one holding a samosa, the other a glass of chai" viewBox="0 0 650 510" className={className} stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* Her: hair behind, neck, kurta, face, hair in front */}
      <path fill="var(--color-ink)" d="M352 215C342 125 390 92 440 95c80 4 96 85 96 165 0 65 22 110-6 155l-70 10-98-95c-12-35-10-75-10-115Z" />
      <path fill="var(--color-skin)" d="M396 280v85c12 34 48 34 60 0v-85Z" />
      <path fill="var(--color-mint)" d="M326 520c0-90 18-138 70-157 12 40 48 40 60 0 66 14 98 70 102 157Z" />
      <path d="M426 398v110" strokeWidth="4" />
      <path strokeWidth="5" d="M408 420h.1M408 445h.1M408 470h.1M444 420h.1M444 445h.1M444 470h.1M390 400h.1M376 420h.1M390 440h.1M376 460h.1M390 480h.1" />
      <path fill="var(--color-skin)" d="M368 200c-2-40 17-62 57-62 45 0 63 32 61 77-2 50-31 87-61 87-33 0-55-42-57-102Z" />
      <path fill="var(--color-ink)" d="M412 130c-26 10-42 38-46 86-18-40-8-108 66-114 82-4 98 86 74 164-8-48-38-108-94-136Z" />
      <path fill="var(--color-ink)" d="M494 235c22 80-6 140-26 205 34 14 74-22 74-98 4-58-18-107-48-107Z" />
      <path stroke="var(--color-muted)" strokeWidth="4" d="M508 300c4 45-8 82-20 118M526 320c2 36-6 64-18 88" />
      <circle cx="400" cy="213" r="21" fill="var(--color-ink)" /><circle cx="454" cy="213" r="21" fill="var(--color-ink)" />
      <path d="M421 209q6-5 12 0M379 208l-10-3M475 208l12-3" strokeWidth="5" />
      <path stroke="var(--color-white)" strokeWidth="4" d="M391 215l10-12M445 215l10-12" />
      <path d="M429 232q-6 12 3 13" strokeWidth="4" /><path d="M407 262q20 18 40-2" strokeWidth="5" />

      {/* Him: neck, tee, ears, face, beard, hair */}
      <path fill="var(--color-skin)" d="M178 265v80c14 36 62 36 76 0v-80Z" />
      <path fill="var(--color-maroon)" d="M66 520c0-95 28-158 104-180 18 42 74 42 92 0 70 20 94 80 94 180Z" />
      <path fill="var(--color-skin)" d="M146 168c-26-8-26 42 2 42M284 168c26-8 26 42-2 42" />
      <path fill="var(--color-skin)" d="M143 170c0-50 27-72 72-72 47 0 72 25 72 75 0 70-27 120-72 120s-72-55-72-123Z" />
      <path fill="var(--color-ink)" d="M143 185c6 26 22 38 40 36 18-10 46-10 64 0 18 2 34-10 40-36 6 70-24 119-72 119s-78-49-72-119Z" />
      <path fill="var(--color-white)" strokeWidth="4" d="M191 244q24 8 48 0-4 25-24 25t-24-25Z" />
      <path fill="var(--color-ink)" d="M139 168c-16-72 22-108 80-106 60-4 88 36 72 106-4-26-12-38-24-46-34 10-74 6-104-2-14 10-20 24-24 48Z" />
      <path stroke="var(--color-muted)" strokeWidth="4" d="M180 84q20-9 42-6M200 100q20-6 44-2" />
      <rect x="157" y="156" width="51" height="38" rx="14" fill="var(--color-ink)" /><rect x="223" y="156" width="51" height="38" rx="14" fill="var(--color-ink)" />
      <path d="M208 168q7-5 15 0M157 167l-13-4M274 167l12-4" strokeWidth="5" />
      <path stroke="var(--color-white)" strokeWidth="4" d="M170 182l12-14M236 182l12-14" />
      <path d="M213 192q-8 14 4 15" strokeWidth="4" />

      {/* Arms, with the sleeve drawn as a thick line over a thicker one */}
      <path strokeWidth="58" d="M112 440 62 478l0-66" /><path stroke="var(--color-maroon)" strokeWidth="46" d="M112 440 62 478l0-66" />
      <path strokeWidth="54" d="M528 446l60 32v-62" /><path stroke="var(--color-mint)" strokeWidth="42" d="M528 446l60 32v-62" />

      {/* Samosa */}
      <path fill="var(--color-amber)" d="M54 262q8-10 16 0l46 86q4 14-10 16-44 8-88 0-14-2-10-16Z" />
      <path strokeWidth="4" d="M62 280q-4 38-26 62M62 280q8 36 30 56M26 352q36 8 74 0" />
      <path fill="var(--color-skin)" d="M36 392c-8-26 0-40 14-40 6 0 10 6 12 10 4-8 24-8 26 4 6 14 2 32-4 40-14 10-42 6-48-14Z" />
      <path strokeWidth="4" d="M62 362v16M76 364v14" />

      {/* Cutting chai */}
      <path fill="var(--color-white)" d="M560 296h58l-8 88h-42Z" /><path fill="var(--color-amber)" strokeWidth="4" d="M562 316h54l-6 66h-42Z" />
      <path strokeWidth="4" d="M580 326l2 48M598 326l-2 48M576 278c-10-14 10-20 0-36M600 278c-10-14 10-20 0-36" />
      <path fill="var(--color-skin)" d="M564 372c-4-20 12-24 22-20h22c12 0 12 14 4 16 8 2 8 14 0 16 4 6 0 14-8 16-22 8-40-4-40-28Z" />
      <path strokeWidth="4" d="M592 368h20M592 384h18" />

      <path d="M4 505q320-5 642 0" strokeWidth="8" />
    </svg>
  );
}
