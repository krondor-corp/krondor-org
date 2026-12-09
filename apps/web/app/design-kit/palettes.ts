// Color roles the design kit lets you edit. Each role drives one or more of
// the site's HSL CSS tokens (see globals.css).
export type Role =
  | "background"
  | "surface"
  | "text"
  | "mutedText"
  | "border"
  | "accent";

export type Palette = Record<Role, string>; // hex values

export const ROLES: { role: Role; label: string; tokens: string[] }[] = [
  {
    role: "background",
    label: "Background",
    tokens: ["background", "card", "popover", "primary-foreground"],
  },
  {
    role: "surface",
    label: "Surface",
    tokens: ["muted", "secondary", "accent"],
  },
  {
    role: "text",
    label: "Text",
    tokens: [
      "foreground",
      "card-foreground",
      "popover-foreground",
      "secondary-foreground",
      "accent-foreground",
    ],
  },
  { role: "mutedText", label: "Muted text", tokens: ["muted-foreground"] },
  { role: "border", label: "Border", tokens: ["border", "input"] },
  { role: "accent", label: "Accent", tokens: ["primary", "ring"] },
];

export const PALETTES: Record<string, { label: string; colors: Palette }> = {
  neutralDark: {
    label: "Neutral dark (current)",
    colors: {
      background: "#121212",
      surface: "#1f1f1f",
      text: "#dedede",
      mutedText: "#8c8c8c",
      border: "#2e2e2e",
      accent: "#dedede",
    },
  },
  neutralLight: {
    label: "Neutral light",
    colors: {
      background: "#fafafa",
      surface: "#f0f0f0",
      text: "#262626",
      mutedText: "#737373",
      border: "#e0e0e0",
      accent: "#262626",
    },
  },
  ink: {
    label: "Warm ink",
    colors: {
      background: "#161412",
      surface: "#23211f",
      text: "#e8e1d5",
      mutedText: "#9e958a",
      border: "#36322f",
      accent: "#e8e1d5",
    },
  },
  inkOchre: {
    label: "Warm ink + ochre",
    colors: {
      background: "#161412",
      surface: "#23211f",
      text: "#e8e1d5",
      mutedText: "#9e958a",
      border: "#36322f",
      accent: "#d4a04c",
    },
  },
  midnight: {
    label: "Midnight + brass",
    colors: {
      background: "#0f1218",
      surface: "#1a1e26",
      text: "#e6e2d8",
      mutedText: "#8b8f99",
      border: "#2a2f3a",
      accent: "#c9b88a",
    },
  },
  paper: {
    label: "Paper",
    colors: {
      background: "#f8f5f0",
      surface: "#ece7df",
      text: "#28231f",
      mutedText: "#736a62",
      border: "#ddd5c9",
      accent: "#28231f",
    },
  },
  oxblood: {
    label: "Paper + oxblood",
    colors: {
      background: "#f8f5f0",
      surface: "#ece7df",
      text: "#28231f",
      mutedText: "#736a62",
      border: "#ddd5c9",
      accent: "#87302a",
    },
  },
  sage: {
    label: "Paper + sage",
    colors: {
      background: "#f4f3ec",
      surface: "#e9e8de",
      text: "#22261f",
      mutedText: "#6b6e63",
      border: "#d9d8cc",
      accent: "#4a6b4f",
    },
  },
};

/** "#rrggbb" -> "h s% l%" (the format globals.css tokens use). */
export function hexToHslTriplet(hex: string): string {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function luminance(hex: string): number {
  const n = Number.parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two hex colors. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** CSS variable declarations for a palette, ready to paste into globals.css. */
export function paletteToCss(p: Palette): string {
  return ROLES.flatMap(({ role, tokens }) =>
    tokens.map((t) => `    --${t}: ${hexToHslTriplet(p[role])};`),
  ).join("\n");
}

export type Mode = "light" | "dark";

export type Theme = {
  name: string;
  description: string;
  heading: string;
  body: string;
  mono: string;
  weight: string;
  tracking: string;
  italic: boolean;
  light: Palette;
  dark: Palette;
};

export const THEMES: Theme[] = [
  {
    name: "Krondor (live)",
    description:
      "What the site uses now: Field Notes colors, Bricolage / Inter / JetBrains Mono.",
    heading: "--kit-bricolage",
    body: "--kit-inter",
    mono: "--kit-jetbrains-mono",
    weight: "500",
    tracking: "-0.025em",
    italic: false,
    light: {
      background: "#f3f4ec",
      surface: "#e7e9dd",
      text: "#1f251f",
      mutedText: "#646b60",
      border: "#d5d9c9",
      accent: "#3d6044",
    },
    dark: {
      background: "#111511",
      surface: "#1b201b",
      text: "#e2e6da",
      mutedText: "#949b8d",
      border: "#2c332c",
      accent: "#9fc39a",
    },
  },
  {
    name: "Library",
    description:
      "Warm paper and ink with an oxblood accent. All serif, like a well-made book.",
    heading: "--kit-newsreader",
    body: "--kit-source-serif",
    mono: "--kit-plex-mono",
    weight: "400",
    tracking: "-0.025em",
    italic: true,
    light: {
      background: "#f8f5ef",
      surface: "#eee8dd",
      text: "#2a2420",
      mutedText: "#6f665c",
      border: "#ddd4c6",
      accent: "#8a2f28",
    },
    dark: {
      background: "#171412",
      surface: "#221e1b",
      text: "#ebe3d6",
      mutedText: "#a39a8e",
      border: "#37312c",
      accent: "#e0897d",
    },
  },
  {
    name: "Studio",
    description:
      "Serif headlines over a clean sans body, with an ochre accent. Bookish but still modern.",
    heading: "--kit-instrument-serif",
    body: "--kit-geist",
    mono: "--kit-geist-mono",
    weight: "400",
    tracking: "-0.025em",
    italic: true,
    light: {
      background: "#f7f6f2",
      surface: "#ecebe5",
      text: "#1f1e1c",
      mutedText: "#6b6964",
      border: "#dcdad3",
      accent: "#8f5f12",
    },
    dark: {
      background: "#141414",
      surface: "#1f1e1c",
      text: "#e9e6df",
      mutedText: "#9b978f",
      border: "#312f2c",
      accent: "#d9a54f",
    },
  },
  {
    name: "Field Notes",
    description:
      "Soft, friendly serifs on sage-tinted paper with a forest-green accent. Calm and approachable.",
    heading: "--kit-fraunces",
    body: "--kit-literata",
    mono: "--kit-dm-mono",
    weight: "400",
    tracking: "-0.025em",
    italic: false,
    light: {
      background: "#f3f4ec",
      surface: "#e7e9dd",
      text: "#1f251f",
      mutedText: "#646b60",
      border: "#d5d9c9",
      accent: "#3d6044",
    },
    dark: {
      background: "#111511",
      surface: "#1b201b",
      text: "#e2e6da",
      mutedText: "#949b8d",
      border: "#2c332c",
      accent: "#9fc39a",
    },
  },
];

/** Full light + dark CSS blocks for globals.css. */
export function themeToCss(light: Palette, dark: Palette): string {
  return `  :root {\n${paletteToCss(light)}\n  }\n\n  .dark {\n${paletteToCss(dark)}\n  }`;
}
