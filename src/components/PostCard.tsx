import Link from "next/link";
import type { Post, Spot } from "@/lib/types";
import { SpotPoster } from "./SpotPoster";

export function PostCard({ post, cover, lead }: { post: Post; cover: Spot; lead?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`group grid gap-5 ${lead ? "" : "md:grid-cols-[14rem_minmax(0,1fr)] md:gap-6"}`}>
      <div className={`relative overflow-hidden rounded-2xl ${lead ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-square"}`}>
        <SpotPoster spot={cover} sizes={lead ? "(min-width: 48rem) 640px, 100vw" : "(min-width: 48rem) 224px, 100vw"} decorative />
        {post.draft && <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-sm font-bold text-white">Draft</span>}
      </div>
      <div>
        <h3 className={`decoration-[3px] underline-offset-4 group-hover:underline ${lead ? "text-3xl md:text-[2.75rem]" : "text-[1.625rem]"}`}>{post.title}</h3>
        <p className={`mt-3 ${lead ? "max-w-[32rem] text-lg" : ""}`}>{post.description}</p>
      </div>
    </Link>
  );
}
