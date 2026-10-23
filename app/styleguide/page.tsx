import type { Metadata } from "next";

import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Brand Styleguide | RedPledge",
  description:
    "Official design system, colors, typography, and logo assets for RedPledge.",
  robots: {
    index: false,
    follow: false,
  },
};

const PALETTE = [
  {
    name: "Ink",
    hex: "#1a0505",
    role: "Primary Text & 2.5px Borders",
    textClass: "text-paper",
    bgClass: "bg-[#1a0505]",
  },
  {
    name: "Paper",
    hex: "#fff8f3",
    role: "Primary Background",
    textClass: "text-ink",
    bgClass: "bg-[#fff8f3]",
  },
  {
    name: "Maroon",
    hex: "#630000",
    role: "Deep Brand Anchor & Shadows",
    textClass: "text-white",
    bgClass: "bg-[#630000]",
  },
  {
    name: "Red",
    hex: "#fb0f0c",
    role: "Primary Brand Punch",
    textClass: "text-ink",
    bgClass: "bg-[#fb0f0c]",
  },
  {
    name: "Coral",
    hex: "#fc4344",
    role: "Secondary Accent & Hover",
    textClass: "text-ink",
    bgClass: "bg-[#fc4344]",
  },
  {
    name: "Pink",
    hex: "#fd6c71",
    role: "Mid-tone Accent & Badges",
    textClass: "text-ink",
    bgClass: "bg-[#fd6c71]",
  },
  {
    name: "Blush",
    hex: "#fad5db",
    role: "Light Tint & Highlights",
    textClass: "text-ink",
    bgClass: "bg-[#fad5db]",
  },
  {
    name: "Sun",
    hex: "#ffd84d",
    role: "Accent Callouts & Badges",
    textClass: "text-ink",
    bgClass: "bg-[#ffd84d]",
  },
  {
    name: "Mint",
    hex: "#9be8c8",
    role: "Status & Success Indicators",
    textClass: "text-ink",
    bgClass: "bg-[#9be8c8]",
  },
];

export default function StyleguidePage() {
  return (
    <main className="bg-paper text-ink mx-auto min-h-screen max-w-7xl space-y-16 px-4 py-12 md:px-12">
      {/* Header */}
      <header className="border-ink space-y-4 border-b-4 pb-8">
        <div className="bg-sun border-ink shadow-hard-xs inline-block -rotate-2 border-2 px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase">
          Design System &amp; Brand Tokens
        </div>
        <h1 className="font-display text-ink text-4xl font-black tracking-tight sm:text-6xl">
          RedPledge Styleguide
        </h1>
        <p className="text-ink/80 font-body max-w-2xl text-lg">
          Friendly neo-brutalism inspired by Gumroad with bespoke identity:
          2.5px ink borders, hard offset shadows, rotated sticker badges, 45°
          diagonal cuts, and strict WCAG 2.1 AA contrast compliance.
        </p>
      </header>

      {/* Palette Section */}
      <section className="space-y-6" aria-labelledby="palette-heading">
        <div className="flex items-center gap-3">
          <h2
            id="palette-heading"
            className="font-display text-ink text-2xl font-extrabold sm:text-3xl"
          >
            Brand Palette
          </h2>
          <span className="bg-blush border-ink rounded-md border px-2.5 py-0.5 font-mono text-xs">
            9 Tokens
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PALETTE.map((c) => (
            <div
              key={c.hex}
              className="border-ink shadow-hard flex flex-col overflow-hidden rounded-lg border-2 bg-white"
            >
              <div
                className={`flex h-28 w-full items-end justify-between p-4 ${c.bgClass} ${c.textClass} border-ink border-b-2`}
              >
                <span className="font-display text-xl font-bold">{c.name}</span>
                <span className="font-mono text-sm font-semibold tracking-wider">
                  {c.hex}
                </span>
              </div>
              <div className="bg-paper/60 font-body space-y-1 p-4 text-sm">
                <div className="text-ink font-semibold">{c.role}</div>
                <div className="text-ink/70 font-mono text-xs">
                  {c.name === "Red" &&
                    "Note: Use ink text for standard body; white text allowed only on large headings (>= 18pt)."}
                  {c.name === "Maroon" && "Contrast with white: 13.7:1 (AAA)"}
                  {c.name === "Ink" && "Contrast with paper: 18.7:1 (AAA)"}
                  {c.name === "Sun" && "Contrast with ink: 14.2:1 (AAA)"}
                  {c.name === "Mint" && "Contrast with ink: 13.8:1 (AAA)"}
                  {c.name === "Pink" && "Contrast with ink: 7.1:1 (AAA)"}
                  {c.name === "Blush" && "Contrast with ink: 14.6:1 (AAA)"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography Section */}
      <section className="space-y-8" aria-labelledby="typography-heading">
        <div className="flex items-center gap-3">
          <h2
            id="typography-heading"
            className="font-display text-ink text-2xl font-extrabold sm:text-3xl"
          >
            Typography Scale
          </h2>
          <span className="bg-sun border-ink rounded-md border px-2.5 py-0.5 font-mono text-xs">
            next/font (zero CLS)
          </span>
        </div>

        <div className="space-y-6">
          {/* Display Font */}
          <div className="border-ink shadow-hard space-y-3 rounded-lg border-2 bg-white p-6">
            <div className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
              Display Font — Bricolage Grotesque (Headlines &amp; Hero)
            </div>
            <div className="font-display text-ink text-5xl leading-none font-black tracking-tight sm:text-6xl">
              Autonomous AI &amp; High-Velocity Software
            </div>
            <div className="font-display text-ink/90 text-3xl font-bold tracking-tight">
              International Engineering for US &amp; UK Enterprise
            </div>
          </div>

          {/* Body Font */}
          <div className="border-ink shadow-hard space-y-3 rounded-lg border-2 bg-white p-6">
            <div className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
              Body Font — Instrument Sans (Copy, Descriptions, UI)
            </div>
            <p className="font-body text-ink text-xl leading-relaxed font-medium">
              RedPledge provides full-service technical execution across five
              divisions: workflow automation, web development, mobile
              applications, custom backend architectures, and ongoing technical
              maintenance.
            </p>
            <p className="font-body text-ink/80 text-base leading-normal">
              Regular 16px body copy remains highly legible with balanced
              character proportions and natural word rhythm on every viewport.
            </p>
          </div>

          {/* Mono Font */}
          <div className="border-ink shadow-hard space-y-3 rounded-lg border-2 bg-white p-6">
            <div className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
              Monospace Font — JetBrains Mono (Badges, Metrics, Labels)
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-paper border-ink rounded border px-2 py-1 font-mono text-xs">
                pnpm verify
              </span>
              <span className="bg-mint border-ink rounded border px-2 py-1 font-mono text-xs font-bold">
                STATUS: OPERATIONAL
              </span>
              <span className="bg-sun border-ink rounded border px-2 py-1 font-mono text-xs font-bold">
                RATE: 99.98%
              </span>
              <span className="bg-blush border-ink rounded border px-2 py-1 font-mono text-xs">
                0x630000
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Variants Section */}
      <section className="space-y-8" aria-labelledby="logos-heading">
        <div className="flex items-center gap-3">
          <h2
            id="logos-heading"
            className="font-display text-ink text-2xl font-extrabold sm:text-3xl"
          >
            Logo Variants
          </h2>
          <span className="bg-mint border-ink rounded-md border px-2.5 py-0.5 font-mono text-xs">
            Full, Mark &amp; Mono
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Full Logo Variant */}
          <div className="border-ink shadow-hard flex flex-col justify-between space-y-4 rounded-lg border-2 bg-white p-6">
            <div>
              <div className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                Variant 1: Full Faceted Logo
              </div>
              <p className="text-ink/70 font-body mt-1 text-sm">
                Full-fidelity gem with multi-color faceted gradients for hero
                and primary desktop branding.
              </p>
            </div>
            <div className="bg-paper/50 border-ink/20 flex items-center justify-center rounded-md border py-8">
              <Logo
                variant="full"
                size={140}
                accessibleName="RedPledge full faceted logo"
              />
            </div>
            <div className="flex items-center justify-center gap-4 pt-2">
              <Logo
                variant="full"
                size={64}
                accessibleName="RedPledge full logo 64px"
              />
              <Logo
                variant="full"
                size={40}
                accessibleName="RedPledge full logo 40px"
              />
            </div>
          </div>

          {/* Simplified Mark Variant */}
          <div className="border-ink shadow-hard flex flex-col justify-between space-y-4 rounded-lg border-2 bg-white p-6">
            <div>
              <div className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                Variant 2: Simplified Mark (24px Legible)
              </div>
              <p className="text-ink/70 font-body mt-1 text-sm">
                Hand-built 6-polygon mark (maroon, red, blush) calibrated for
                micro-sizes, favicons, and mobile navigation.
              </p>
            </div>
            <div className="bg-paper/50 border-ink/20 flex items-center justify-center rounded-md border py-8">
              <Logo
                variant="mark"
                size={72}
                accessibleName="RedPledge simplified mark 72px"
              />
            </div>
            <div className="flex items-center justify-center gap-4 pt-2">
              <Logo
                variant="mark"
                size={32}
                accessibleName="RedPledge simplified mark 32px"
              />
              <Logo
                variant="mark"
                size={24}
                accessibleName="RedPledge simplified mark 24px"
              />
              <span className="text-ink/60 font-mono text-xs">24px crisp</span>
            </div>
          </div>

          {/* Monochrome Variant */}
          <div className="border-ink shadow-hard flex flex-col justify-between space-y-4 rounded-lg border-2 bg-white p-6">
            <div>
              <div className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                Variant 3: Mono (currentColor)
              </div>
              <p className="text-ink/70 font-body mt-1 text-sm">
                Single-color mark using currentColor and opacity depth for dark
                mode, invoices, stamps, and footer links.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-paper border-ink text-ink flex items-center justify-center rounded border p-4">
                <Logo
                  variant="mono"
                  size={48}
                  accessibleName="Mono mark on light"
                />
              </div>
              <div className="bg-ink border-ink text-paper flex items-center justify-center rounded border p-4">
                <Logo
                  variant="mono"
                  size={48}
                  accessibleName="Mono mark on dark"
                />
              </div>
              <div className="bg-red border-ink text-ink flex items-center justify-center rounded border p-4">
                <Logo
                  variant="mono"
                  size={48}
                  accessibleName="Mono mark on red"
                />
              </div>
              <div className="bg-sun border-ink text-ink flex items-center justify-center rounded border p-4">
                <Logo
                  variant="mono"
                  size={48}
                  accessibleName="Mono mark on sun"
                />
              </div>
            </div>
            <div className="text-ink/60 pt-2 text-center font-mono text-xs">
              Adapts dynamically to parent text color
            </div>
          </div>
        </div>
      </section>

      {/* Neo-brutalist Component Tokens */}
      <section
        className="border-ink space-y-6 border-t-2 pt-8"
        aria-labelledby="ui-heading"
      >
        <h2
          id="ui-heading"
          className="font-display text-ink text-2xl font-extrabold sm:text-3xl"
        >
          Neo-brutalist Styling Motifs
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-ink shadow-hard space-y-2 rounded-md border-2 bg-white p-4">
            <span className="text-maroon font-mono text-xs font-bold">
              BORDER: 2.5px
            </span>
            <p className="font-body text-ink/80 text-sm">
              High-contrast solid ink boundaries anchor all cards and blocks.
            </p>
          </div>

          <div className="border-ink shadow-hard-md space-y-2 rounded-md border-2 bg-white p-4">
            <span className="text-maroon font-mono text-xs font-bold">
              SHADOW: Hard Offset
            </span>
            <p className="font-body text-ink/80 text-sm">
              Zero blur offset shadows create distinct physical depth.
            </p>
          </div>

          <div className="border-ink shadow-hard space-y-2 rounded-lg border-2 bg-white p-4">
            <span className="text-maroon font-mono text-xs font-bold">
              RADIUS: 12px–16px
            </span>
            <p className="font-body text-ink/80 text-sm">
              Soft rounded corners balance brutalism with friendly warmth.
            </p>
          </div>

          <div className="bg-sun border-ink shadow-hard rotate-1 space-y-2 rounded-md border-2 p-4">
            <span className="text-ink font-mono text-xs font-bold">
              MOTIF: Sticker Badges
            </span>
            <p className="font-body text-ink/90 text-sm">
              Rotated sticker labels emphasize calls-to-action and key metrics.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
