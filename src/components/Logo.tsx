import { site } from "@/config/site";

/** Placeholder wordmark. Replace the contents of this file when the real logo arrives. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink py-1.5 pr-4 pl-1.5 font-display text-xl leading-none font-extrabold tracking-tight text-white">
      <svg aria-hidden width="30" height="30" viewBox="0 0 30 30">
        <circle cx="15" cy="15" r="15" fill="var(--color-yellow)" />
        <path d="M15 15V5M15 15v9" stroke="var(--color-ink)" strokeWidth="3.500" strokeLinecap="round" />
        <circle cx="15" cy="15" r="2.800" fill="var(--color-ink)" />
      </svg>
      {site.name}
    </span>
  );
}
