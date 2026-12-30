import type { Metadata } from "next";
import { Band } from "@/components/Band";
import { PostCard } from "@/components/PostCard";
import { getPosts, getSpot } from "@/lib/repository";
import type { Spot } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pune evening guides",
  description: "Neighbourhood notes and date plans for Pune evenings, with rough budgets for two.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await getPosts();
  const covers = await Promise.all(posts.map((p) => getSpot(p.coverSpot)));
  return (
    <Band colour="cream">
      <h1 className="h1 mb-12 max-w-[50rem]">Read it on the way there</h1>
      <ul className="grid gap-12 md:grid-cols-3 md:gap-8 [&_a]:!grid-cols-1">
        {posts.map((p, i) => <li key={p.slug}><PostCard post={p} cover={covers[i] as Spot} /></li>)}
      </ul>
    </Band>
  );
}
