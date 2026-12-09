"use client";

import { site } from "@/lib/site";
import { useEffect, useState } from "react";
import { Logo } from "../components/logo";
import { services } from "../components/services-data";
import type { KitFont } from "./fonts";
import {
  type Mode,
  PALETTES,
  type Palette,
  ROLES,
  type Role,
  THEMES,
  type Theme,
  contrast,
  hexToHslTriplet,
  themeToCss,
} from "./palettes";

type Props = { sans: KitFont[]; serif: KitFont[]; mono: KitFont[] };

const WEIGHTS = ["300", "400", "500", "600", "700"];
const TRACKING = [
  { label: "Tight", value: "-0.04em" },
  { label: "Snug", value: "-0.025em" },
  { label: "Normal", value: "0em" },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-16 border-t border-border">
      <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-[family-name:var(--kit-mono)]">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Picker({
  label,
  value,
  onChange,
  groups,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  groups: { label: string; fonts: KitFont[] }[];
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-muted-foreground">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input py-1.5 text-sm text-foreground"
      >
        {groups.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.fonts.map((f) => (
              <option key={f.cssVar} value={f.cssVar}>
                {f.name} ({f.note})
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function Segmented({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
      {label}
      <div className="flex border border-input rounded-md overflow-hidden">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`px-2.5 py-1.5 text-sm transition-colors ${
              value === o.value
                ? "bg-foreground text-background"
                : "text-foreground hover:bg-muted"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ContrastRow({
  label,
  fg,
  bg,
}: {
  label: string;
  fg: string;
  bg: string;
}) {
  const ratio = contrast(fg, bg);
  const grade =
    ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA large" : "Fail";
  return (
    <div className="flex items-center justify-between gap-4 py-2 text-sm">
      <span className="flex items-center gap-3">
        <span
          className="inline-flex w-10 h-6 items-center justify-center rounded text-xs border border-border"
          style={{ background: bg, color: fg }}
        >
          Aa
        </span>
        {label}
      </span>
      <span
        className={
          grade === "Fail" ? "text-destructive" : "text-muted-foreground"
        }
      >
        {ratio.toFixed(2)}:1 · {grade}
      </span>
    </div>
  );
}

export function DesignKit({ sans, serif, mono }: Props) {
  const initial = THEMES[0];
  const [themeName, setThemeName] = useState(initial.name);
  const [heading, setHeading] = useState(initial.heading);
  const [body, setBody] = useState(initial.body);
  const [code, setCode] = useState(initial.mono);
  const [weight, setWeight] = useState(initial.weight);
  const [tracking, setTracking] = useState(initial.tracking);
  const [italic, setItalic] = useState(initial.italic);
  const [mode, setMode] = useState<Mode>("light");
  const [palettes, setPalettes] = useState<Record<Mode, Palette>>({
    light: initial.light,
    dark: initial.dark,
  });
  const [copied, setCopied] = useState(false);
  const [logoRx, setLogoRx] = useState("10px");
  const [logoFill, setLogoFill] = useState("accent");

  // Logo treatment previews (also reaches the nav logo). Site defaults live
  // in globals.css (--logo-rx: 10px, --logo-fill: accent).
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--logo-rx", logoRx);
    root.style.setProperty(
      "--logo-fill",
      logoFill === "accent" ? "hsl(var(--primary))" : "currentColor",
    );
    return () => {
      root.style.removeProperty("--logo-rx");
      root.style.removeProperty("--logo-fill");
    };
  }, [logoRx, logoFill]);

  const colors = palettes[mode];

  // Push the active mode's colors onto <html> so the whole page (nav and
  // footer included) previews them, and sync the .dark class.
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains("dark");
    root.classList.toggle("dark", mode === "dark");
    const set: string[] = [];
    for (const { role, tokens } of ROLES) {
      for (const t of tokens) {
        root.style.setProperty(`--${t}`, hexToHslTriplet(colors[role]));
        set.push(`--${t}`);
      }
    }
    return () => {
      for (const t of set) root.style.removeProperty(t);
      root.classList.toggle("dark", hadDark);
    };
  }, [colors, mode]);

  const loadPalette = (key: string) => {
    setThemeName("Custom");
    setPalettes((p) => ({ ...p, [mode]: PALETTES[key].colors }));
  };

  const setRole = (role: Role, hex: string) => {
    setThemeName("Custom");
    setPalettes((p) => ({ ...p, [mode]: { ...p[mode], [role]: hex } }));
  };

  const applyTheme = (t: Theme) => {
    setThemeName(t.name);
    setHeading(t.heading);
    setBody(t.body);
    setCode(t.mono);
    setWeight(t.weight);
    setTracking(t.tracking);
    setItalic(t.italic);
    setPalettes({ light: t.light, dark: t.dark });
  };

  const css = themeToCss(palettes.light, palettes.dark);
  const copyCss = async () => {
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const nameOf = (v: string) =>
    [...sans, ...serif, ...mono].find((f) => f.cssVar === v)?.name ?? v;

  const vars = {
    "--kit-heading": `var(${heading})`,
    "--kit-body": `var(${body})`,
    "--kit-mono": `var(${code})`,
    fontFamily: `var(${body}), ui-sans-serif, system-ui, sans-serif`,
  } as React.CSSProperties;

  const h = {
    fontFamily: "var(--kit-heading)",
    fontWeight: weight,
    letterSpacing: tracking,
  } as React.CSSProperties;
  const m = { fontFamily: "var(--kit-mono)" } as React.CSSProperties;

  return (
    <div style={vars} className="pb-24">
      {/* Controls */}
      <div className="sticky top-0 z-10 -mx-6 px-6 py-4 bg-background/90 backdrop-blur border-b border-border space-y-4">
        <div className="flex flex-wrap items-start gap-3">
          {THEMES.map((t) => (
            <button
              key={t.name}
              type="button"
              onClick={() => applyTheme(t)}
              className={`text-left w-56 px-3 py-2 rounded-md border transition-colors ${
                themeName === t.name
                  ? "border-primary"
                  : "border-border hover:border-foreground/40"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="flex">
                  {[t[mode].background, t[mode].text, t[mode].accent].map(
                    (c) => (
                      <span
                        key={c}
                        className="w-3 h-3 rounded-full border border-border -mr-1"
                        style={{ background: c }}
                      />
                    ),
                  )}
                </span>
                <span className="ml-1 text-sm text-foreground">{t.name}</span>
              </span>
              <span className="mt-1 block text-xs text-muted-foreground leading-snug">
                {t.description}
              </span>
            </button>
          ))}
          <div className="ml-auto">
            <Segmented
              label="Mode"
              value={mode}
              onChange={(v) => setMode(v as Mode)}
              options={[
                { label: "Light", value: "light" },
                { label: "Dark", value: "dark" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <Picker
            label="Headings"
            value={heading}
            onChange={setHeading}
            groups={[
              { label: "Sans", fonts: sans },
              { label: "Serif", fonts: serif },
            ]}
          />
          <Picker
            label="Body"
            value={body}
            onChange={setBody}
            groups={[
              { label: "Sans", fonts: sans },
              { label: "Serif", fonts: serif },
            ]}
          />
          <Picker
            label="Mono"
            value={code}
            onChange={setCode}
            groups={[{ label: "Mono", fonts: mono }]}
          />
          <Segmented
            label="Heading weight"
            value={weight}
            onChange={setWeight}
            options={WEIGHTS.map((w) => ({ label: w, value: w }))}
          />
          <Segmented
            label="Heading tracking"
            value={tracking}
            onChange={setTracking}
            options={TRACKING}
          />
          <Segmented
            label="Tagline"
            value={italic ? "italic" : "roman"}
            onChange={(v) => setItalic(v === "italic")}
            options={[
              { label: "Roman", value: "roman" },
              { label: "Italic", value: "italic" },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <Segmented
            label="Logo corners"
            value={logoRx}
            onChange={setLogoRx}
            options={[
              { label: "Sharp", value: "0px" },
              { label: "Soft", value: "5px" },
              { label: "Round", value: "10px" },
              { label: "Pill", value: "24px" },
            ]}
          />
          <Segmented
            label="Logo color"
            value={logoFill}
            onChange={setLogoFill}
            options={[
              { label: "Text", value: "text" },
              { label: "Accent", value: "accent" },
            ]}
          />
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            Load palette into {mode}
            <select
              value=""
              onChange={(e) => e.target.value && loadPalette(e.target.value)}
              className="input py-1.5 text-sm text-foreground"
            >
              <option value="">Choose…</option>
              {Object.entries(PALETTES).map(([k, p]) => (
                <option key={k} value={k}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          {ROLES.map(({ role, label }) => (
            <label
              key={role}
              className="flex flex-col gap-1 text-xs text-muted-foreground"
            >
              {label}
              <span className="flex items-center gap-2 input py-1 px-1.5 w-auto">
                <input
                  type="color"
                  value={colors[role]}
                  onChange={(e) => setRole(role, e.target.value)}
                  className="w-7 h-7 rounded cursor-pointer bg-transparent border-0 p-0"
                />
                <span className="text-xs text-foreground pr-1" style={m}>
                  {colors[role]}
                </span>
              </span>
            </label>
          ))}
          <button
            type="button"
            onClick={copyCss}
            className="px-3 py-1.5 text-sm rounded-md border border-input hover:bg-muted"
          >
            {copied ? "Copied" : "Copy CSS"}
          </button>
        </div>

        <p className="text-xs text-muted-foreground" style={m}>
          theme: {themeName} · {mode} · headings: {nameOf(heading)} {weight} /{" "}
          {tracking} · body: {nameOf(body)} · mono: {nameOf(code)}
        </p>
      </div>

      {/* Hero preview */}
      <section className="py-20">
        <h1 className="text-4xl sm:text-6xl leading-[1.05]" style={h}>
          {site.name}.
          <span
            className={`block text-muted-foreground ${italic ? "italic" : ""}`}
          >
            Technical leadership and software, built to ship.
          </span>
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground max-w-xl">
          {site.name} provides fractional CTO and engineering consulting
          services, builds apps for clients, and develops its own software
          products and open source tools.
        </p>
        <span className="mt-10 inline-block text-sm text-primary border-b border-primary pb-0.5">
          Start a conversation &rarr;
        </span>
      </section>

      <Section title="Color">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <div className="grid grid-cols-3 gap-4">
              {ROLES.map(({ role, label }) => (
                <div key={role}>
                  <div
                    className="h-16 rounded-md border border-border"
                    style={{ background: colors[role] }}
                  />
                  <p className="mt-2 text-xs">{label}</p>
                  <p className="text-xs text-muted-foreground" style={m}>
                    {colors[role]}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 divide-y divide-border">
              <ContrastRow
                label="Text on background"
                fg={colors.text}
                bg={colors.background}
              />
              <ContrastRow
                label="Muted text on background"
                fg={colors.mutedText}
                bg={colors.background}
              />
              <ContrastRow
                label="Accent on background"
                fg={colors.accent}
                bg={colors.background}
              />
              <ContrastRow
                label="Text on surface"
                fg={colors.text}
                bg={colors.surface}
              />
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              CSS for globals.css (light + dark)
            </p>
            <pre
              className="mt-2 p-4 rounded-md bg-muted text-xs leading-relaxed overflow-x-auto"
              style={m}
            >
              {css}
            </pre>
          </div>
        </div>
      </Section>

      <Section title="Logo">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="aspect-square rounded-lg bg-background border border-border text-foreground flex items-center justify-center">
            <Logo className="w-20 h-20" />
          </div>
          <div className="aspect-square rounded-lg bg-foreground text-background flex items-center justify-center">
            <Logo className="w-20 h-20" />
          </div>
          <div className="aspect-square rounded-lg bg-muted text-primary flex items-end justify-center gap-6 p-8">
            <Logo className="w-4 h-4" />
            <Logo className="w-6 h-6" />
            <Logo className="w-7 h-7" />
            <Logo className="w-10 h-10" />
            <Logo className="w-14 h-14" />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-6 text-sm" style={m}>
          <a
            href="/brand/logo-black.svg"
            download
            className="text-muted-foreground hover:text-foreground"
          >
            logo-black.svg &darr;
          </a>
          <a
            href="/brand/logo-white.svg"
            download
            className="text-muted-foreground hover:text-foreground"
          >
            logo-white.svg &darr;
          </a>
        </div>
        <div className="mt-10 flex items-center gap-4">
          <Logo className="w-10 h-10" />
          <span className="text-3xl" style={h}>
            {site.name}.
          </span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Mark next to the name, set in the heading font (for reference).
        </p>
      </Section>

      <Section title="Type scale">
        <div className="space-y-8">
          {[
            ["Display / 60", "text-6xl", "Built to ship."],
            ["H1 / 48", "text-5xl", "Fractional CTO"],
            ["H2 / 36", "text-4xl", "Engineering consulting"],
            ["H3 / 24", "text-2xl", "App development"],
            ["H4 / 20", "text-xl", "Geney, JAX, jig"],
          ].map(([label, size, text]) => (
            <div
              key={label}
              className="grid sm:grid-cols-[140px_1fr] gap-2 items-baseline"
            >
              <span className="text-xs text-muted-foreground" style={m}>
                {label}
              </span>
              <span className={`${size} leading-tight`} style={h}>
                {text}
              </span>
            </div>
          ))}
          {[
            [
              "Body L / 18",
              "text-lg",
              "For founders and small teams who need senior technical judgment and hands-on engineering, without a full-time executive hire.",
            ],
            [
              "Body / 16",
              "text-base",
              "Architecture reviews, AI and agent systems, platform and infrastructure, prototypes and MVPs. The quick brown fox jumps over the lazy dog.",
            ],
            [
              "Small / 14",
              "text-sm",
              "Products and open source tools built and maintained by Krondor Corp.",
            ],
            ["Caption / 12", "text-xs", "Last updated November 25, 2026"],
          ].map(([label, size, text]) => (
            <div
              key={label}
              className="grid sm:grid-cols-[140px_1fr] gap-2 items-baseline"
            >
              <span className="text-xs text-muted-foreground" style={m}>
                {label}
              </span>
              <p className={`${size} leading-relaxed max-w-2xl`}>{text}</p>
            </div>
          ))}
          <div className="grid sm:grid-cols-[140px_1fr] gap-2 items-baseline">
            <span className="text-xs text-muted-foreground" style={m}>
              Mono / 14
            </span>
            <pre className="text-sm text-muted-foreground" style={m}>
              {"$ jig spawn --task 'ship it'  # 0O 1lI {}[] => !="}
            </pre>
          </div>
          <div className="grid sm:grid-cols-[140px_1fr] gap-2 items-baseline">
            <span className="text-xs text-muted-foreground" style={m}>
              Glyphs
            </span>
            <p className="text-2xl tracking-wide">
              Aa Bb Gg Kk Rr 0123456789 &amp; @ ? ! &rarr;
            </p>
          </div>
        </div>
      </Section>

      <Section title="Components">
        <div className="space-y-12">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              className="px-5 py-2.5 text-sm rounded bg-foreground text-background hover:bg-foreground/90"
            >
              Primary button
            </button>
            <button
              type="button"
              className="px-5 py-2.5 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Accent button
            </button>
            <button
              type="button"
              className="px-5 py-2.5 text-sm rounded border border-border hover:border-foreground/40"
            >
              Secondary button
            </button>
            <span className="text-sm text-primary border-b border-primary pb-0.5">
              Accent link CTA &rarr;
            </span>
            <span className="text-sm border-b border-foreground pb-0.5">
              Text link CTA &rarr;
            </span>
            <span className="text-sm text-muted-foreground hover:text-foreground">
              Quiet link &rarr;
            </span>
          </div>

          <div className="flex gap-6 text-sm">
            <span className="text-primary">Services</span>
            <span className="text-muted-foreground">Work</span>
            <span className="text-muted-foreground">About</span>
            <span className="text-muted-foreground">Writing</span>
            <span className="text-muted-foreground">Contact</span>
          </div>

          <div className="max-w-sm space-y-4">
            <label className="block space-y-1.5">
              <span className="text-sm text-muted-foreground">Email</span>
              <input className="input" placeholder="you@company.com" />
            </label>
          </div>

          <div className="rounded-lg bg-muted p-8 max-w-xl">
            <p className="text-xl" style={h}>
              A note on a surface
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Surface color is used for cards, code blocks, and quiet callouts
              like this one.
            </p>
          </div>

          <ul className="divide-y divide-border border-y border-border">
            {services.map((s) => (
              <li
                key={s.title}
                className="py-8 grid gap-2 sm:grid-cols-[1fr_2fr] sm:gap-12"
              >
                <h3 className="text-xl" style={h}>
                  {s.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {s.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </div>
  );
}
