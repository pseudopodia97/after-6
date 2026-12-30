import { areas } from "../data/areas.ts";
import { evenings } from "../data/evenings.ts";
import { posts } from "../data/posts.ts";
import { routes } from "../data/routes.ts";
import { spots } from "../data/spots.ts";

// The only place pages read content from. Swap these bodies for Supabase or Sanity calls later.
export const getAreas = async () => areas;
export const getSpots = async () => spots;
export const getSpot = async (slug: string) => spots.find((s) => s.slug === slug);
export const getRoutes = async () => routes;
export const getEvenings = async () => evenings;
export const getPosts = async () => posts;
export const getPost = async (slug: string) => posts.find((p) => p.slug === slug);
