// Font loading per docs/01-typography.md §2. next/font downloads at build time
// and self-hosts from this domain: no runtime third-party requests (rule 9).
// Family names are only ever referenced through the variables below, which
// tokens.css maps into --font-display / --font-sans / --font-mono.
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";

export const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"], // latin-ext: accented/dotted names (Team page)
  // No italic style: nothing on the site uses it — dropping it removes a
  // ~147KB woff2 from the first-load preload set (Lighthouse, 27 Dec 2026).
  style: ["normal"],
  axes: ["opsz"], // optical size axis (variable font)
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: true, // size-matched fallback to prevent layout shift
});

export const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});
