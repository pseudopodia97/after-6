import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Band } from "@/components/Band";
import { PostBody } from "@/components/PostBody";
import { SpotPoster } from "@/components/SpotPoster";
import { site } from "@/config/site";
import { getPost, getPosts, getSpots } from "@/lib/repository";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
    robots: post.draft ? { index: false } : undefined,
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const spots = await getSpots();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Band colour="blush">
        <div className="-mt-10 grid items-center gap-10 md:-mt-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="h1 !text-[clamp(2.5rem,5vw,4.5rem)]">{post.title}</h1>
            <p className="mt-5 text-xl">{post.description}</p>
            <p className="mt-6 font-semibold">
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
              {post.draft && <span className="ml-3 rounded-full bg-ink px-3 py-1.5 text-white">Draft</span>}
            </p>
          </div>
          <div className="panel panel-lg aspect-[4/3] overflow-hidden"><SpotPoster spot={spots.find((s) => s.slug === post.coverSpot)!} sizes="(min-width: 48rem) 540px, 100vw" eager /></div>
        </div>
      </Band>
      <Band colour="white" tab="The plan"><PostBody post={post} spots={spots} /></Band>
    </article>
  );
}
