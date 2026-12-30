import type { ReactNode } from "react";

const colours = {
  yellow: "bg-yellow", cream: "bg-cream", mint: "bg-mint", blush: "bg-blush", white: "bg-white",
  charcoal: "bg-charcoal text-white on-dark", indigo: "bg-indigo text-white on-dark",
};

export type BandColour = keyof typeof colours;

type Props = { id?: string; colour: BandColour; tab?: string; darkSeam?: boolean; as?: "section" | "footer"; children: ReactNode };

/** One full-bleed colour block that slides over the block before it. */
export function Band({ id, colour, tab, darkSeam, as: Tag = "section", children }: Props) {
  return (
    <Tag id={id} className={`relative overflow-x-clip ${tab ? "-mt-8 rounded-t-[2rem]" : ""} ${colours[colour]}`}>
      {tab && (
        <div className="wrap absolute inset-x-0 -top-5">
          <p className={`inline-flex h-10 items-center rounded-full bg-ink px-5 text-sm font-bold text-white ${darkSeam ? "ring-[2.5px] ring-yellow" : ""}`}>{tab}</p>
        </div>
      )}
      <div className="wrap pt-20 pb-24 md:pt-28 md:pb-36">{children}</div>
    </Tag>
  );
}

export function BandHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 max-w-[44rem] md:mb-12">
      <h2 className="h2">{title}</h2>
      {children && <p className="mt-4 max-w-[36rem] text-lg">{children}</p>}
    </div>
  );
}
