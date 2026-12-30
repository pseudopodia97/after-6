import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioEditor } from "@/components/StudioEditor";
import { getSpots } from "@/lib/repository";

export const metadata: Metadata = { title: "Studio", robots: { index: false } };

export default async function Studio() {
  if (process.env.NODE_ENV === "production") notFound();
  return <StudioEditor initial={await getSpots()} />;
}
