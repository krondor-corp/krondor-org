import {
  Bricolage_Grotesque,
  Crimson_Pro,
  DM_Mono,
  DM_Sans,
  EB_Garamond,
  Fraunces,
  Geist,
  Geist_Mono,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Instrument_Sans,
  Instrument_Serif,
  Inter,
  Inter_Tight,
  JetBrains_Mono,
  Libre_Baskerville,
  Literata,
  Lora,
  Manrope,
  Newsreader,
  Petrona,
  Schibsted_Grotesk,
  Source_Serif_4,
  Space_Grotesk,
  Space_Mono,
  Spectral,
  Young_Serif,
} from "next/font/google";

// Candidate fonts for the design kit. Each gets its own CSS variable so the
// kit can swap them live. Loaded only on /design-kit.
const geist = Geist({ subsets: ["latin"], variable: "--kit-geist" });
const inter = Inter({ subsets: ["latin"], variable: "--kit-inter" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--kit-inter-tight",
});
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--kit-instrument-sans",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--kit-space-grotesk",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--kit-plex-sans",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--kit-manrope" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--kit-dm-sans" });
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--kit-schibsted",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--kit-bricolage",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--kit-instrument-serif",
});
const fraunces = Fraunces({ subsets: ["latin"], variable: "--kit-fraunces" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--kit-newsreader",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--kit-geist-mono",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--kit-jetbrains-mono",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--kit-plex-mono",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--kit-space-mono",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--kit-dm-mono",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--kit-source-serif",
});
const literata = Literata({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--kit-literata",
});
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--kit-eb-garamond",
});
const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--kit-lora",
});
const crimson = Crimson_Pro({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--kit-crimson",
});
const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--kit-baskerville",
});
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--kit-spectral",
});
const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--kit-young-serif",
});
const petrona = Petrona({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--kit-petrona",
});

export type KitFont = { name: string; cssVar: string; note: string };

export const sansFonts: KitFont[] = [
  { name: "Geist", cssVar: "--kit-geist", note: "current" },
  { name: "Inter", cssVar: "--kit-inter", note: "previous" },
  { name: "Inter Tight", cssVar: "--kit-inter-tight", note: "tighter Inter" },
  {
    name: "Instrument Sans",
    cssVar: "--kit-instrument-sans",
    note: "crisp, editorial",
  },
  {
    name: "Space Grotesk",
    cssVar: "--kit-space-grotesk",
    note: "technical, quirky",
  },
  { name: "IBM Plex Sans", cssVar: "--kit-plex-sans", note: "engineered" },
  { name: "Manrope", cssVar: "--kit-manrope", note: "geometric, soft" },
  { name: "DM Sans", cssVar: "--kit-dm-sans", note: "geometric, friendly" },
  {
    name: "Schibsted Grotesk",
    cssVar: "--kit-schibsted",
    note: "newsy grotesk",
  },
  {
    name: "Bricolage Grotesque",
    cssVar: "--kit-bricolage",
    note: "characterful",
  },
];

export const serifFonts: KitFont[] = [
  {
    name: "Instrument Serif",
    cssVar: "--kit-instrument-serif",
    note: "display only, 400",
  },
  { name: "Fraunces", cssVar: "--kit-fraunces", note: "soft, expressive" },
  { name: "Newsreader", cssVar: "--kit-newsreader", note: "bookish" },
  {
    name: "Source Serif 4",
    cssVar: "--kit-source-serif",
    note: "workhorse, readable",
  },
  { name: "Literata", cssVar: "--kit-literata", note: "e-book, warm" },
  { name: "EB Garamond", cssVar: "--kit-eb-garamond", note: "classic book" },
  { name: "Lora", cssVar: "--kit-lora", note: "calligraphic, friendly" },
  { name: "Crimson Pro", cssVar: "--kit-crimson", note: "old-style, elegant" },
  {
    name: "Libre Baskerville",
    cssVar: "--kit-baskerville",
    note: "traditional, sturdy",
  },
  { name: "Spectral", cssVar: "--kit-spectral", note: "refined, screen-first" },
  {
    name: "Young Serif",
    cssVar: "--kit-young-serif",
    note: "chunky, display, 400",
  },
  { name: "Petrona", cssVar: "--kit-petrona", note: "modern, approachable" },
];

export const monoFonts: KitFont[] = [
  { name: "Geist Mono", cssVar: "--kit-geist-mono", note: "current" },
  { name: "JetBrains Mono", cssVar: "--kit-jetbrains-mono", note: "previous" },
  { name: "IBM Plex Mono", cssVar: "--kit-plex-mono", note: "engineered" },
  { name: "Space Mono", cssVar: "--kit-space-mono", note: "retro" },
  { name: "DM Mono", cssVar: "--kit-dm-mono", note: "light, quiet" },
];

export const kitFontClasses = [
  geist,
  inter,
  interTight,
  instrumentSans,
  spaceGrotesk,
  plexSans,
  manrope,
  dmSans,
  schibsted,
  bricolage,
  instrumentSerif,
  fraunces,
  newsreader,
  geistMono,
  jetbrainsMono,
  plexMono,
  spaceMono,
  dmMono,
  sourceSerif,
  literata,
  ebGaramond,
  lora,
  crimson,
  baskerville,
  spectral,
  youngSerif,
  petrona,
]
  .map((f) => f.variable)
  .join(" ");
