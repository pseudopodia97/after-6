import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SavedDrawer } from "@/components/SavedDrawer";
import { site } from "@/config/site";
import { getSpots } from "@/lib/repository";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], weight: "800", variable: "--font-bricolage" });
const body = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta" });
const mono = DM_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-dm-mono", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: Pune evenings for two`, template: `%s | ${site.name}` },
  description: site.tagline,
  openGraph: { siteName: site.name, locale: "en_IN", type: "website" },
};

export const viewport: Viewport = { themeColor: "#FFC700", viewportFit: "cover" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="btn !fixed top-3 left-3 z-50 opacity-0 not-focus:pointer-events-none focus:opacity-100">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <SavedDrawer spots={await getSpots()} />
      </body>
    </html>
  );
}
