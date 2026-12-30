import Link from "next/link";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { OpenSavedButton } from "./SaveButton";

const links = [["/#nearby", "Nearby"], ["/#cards", "Cards"], ["/#routes", "Routes"], ["/blog", "Blog"]];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-[2.5px] border-ink bg-yellow pt-[env(safe-area-inset-top)]">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} by ${site.by}, home`} className="flex min-h-11 shrink-0 flex-col items-start justify-center gap-x-2.5 gap-y-0.5 lg:flex-row lg:items-center"><Logo /><span className="pl-1.5 text-xs leading-none font-bold whitespace-nowrap lg:pl-0 lg:text-sm">by {site.by}</span></Link>
        <nav aria-label="Main" className="ml-auto hidden gap-2 md:flex">
          {links.map(([href, name]) => (
            <Link key={href} href={href} className="flex min-h-11 items-center rounded-full px-4 font-bold hover:bg-ink hover:text-white">{name}</Link>
          ))}
        </nav>
        <OpenSavedButton />
      </div>
    </header>
  );
}
