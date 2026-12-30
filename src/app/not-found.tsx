import Link from "next/link";
import { Band } from "@/components/Band";

export default function NotFound() {
  return (
    <Band colour="blush">
      <h1 className="h1 max-w-[46rem]">Wrong turn. Happens on Baner Road daily.</h1>
      <p className="mt-6 text-xl">This page doesn’t exist, or it moved without telling us.</p>
      <Link href="/#cards" className="btn btn-yellow mt-8">Find a real spot</Link>
    </Band>
  );
}
