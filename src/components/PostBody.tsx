import type { Post, Spot } from "@/lib/types";
import { SpotCard } from "./SpotCard";
import { PhotoCredit } from "./PhotoCredit";
import { SpotPoster } from "./SpotPoster";

export function PostBody({ post, spots }: { post: Post; spots: Spot[] }) {
  const find = (slug: string) => spots.find((s) => s.slug === slug);
  return (
    <div className="mx-auto max-w-[42rem] text-lg">
      {post.body.map((block, i) => {
        if (block.type === "heading") return <h2 key={i} className="mt-14 mb-3 text-3xl md:text-4xl">{block.text}</h2>;
        if (block.type === "paragraph") return <p key={i} className="mb-6">{block.text}</p>;
        const spot = find(block.spot);
        if (!spot) return null;
        if (block.type === "spot") return <div key={i} className="my-8 max-w-[24rem] text-base"><SpotCard spot={spot} /></div>;
        return (
          <figure key={i} className="my-8">
            <div className="panel aspect-[4/3] overflow-hidden"><SpotPoster spot={spot} sizes="(min-width: 48rem) 672px, 100vw" /></div>
            <figcaption className="mt-3 text-base">{block.caption} <PhotoCredit spot={spot} /></figcaption>
          </figure>
        );
      })}
    </div>
  );
}
