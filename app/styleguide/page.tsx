"use client";

import { Logo } from "@/components/Logo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Input } from "@/components/ui/Input";
import { FieldError, Label } from "@/components/ui/Label";
import { Marquee } from "@/components/ui/Marquee";
import { Section } from "@/components/ui/Section";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Sticker } from "@/components/ui/Sticker";
import { Textarea } from "@/components/ui/Textarea";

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
    role: "Primary Canvas Background",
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
    role: "Attention Callouts & Badges",
    textClass: "text-ink",
    bgClass: "bg-[#ffd84d]",
  },
  {
    name: "Mint",
    hex: "#9be8c8",
    role: "Operational Status Indicators",
    textClass: "text-ink",
    bgClass: "bg-[#9be8c8]",
  },
];

export default function StyleguidePage() {
  return (
    <main className="bg-paper text-ink min-h-screen space-y-20 pb-28">
      {/* Top Banner Marquee */}
      <Marquee speed={20} showControls className="bg-sun">
        <span className="text-ink font-mono text-xs font-black tracking-wider uppercase">
          REDPLEDGE COMPONENT KIT • 2.5PX INK BORDERS • ZERO-BLUR HARD SHADOWS •
          45° DIAGONAL CUTS • ACCESSIBILITY FIRST
        </span>
      </Marquee>

      <Container size="lg" className="space-y-16">
        {/* Header */}
        <header className="border-ink space-y-4 border-b-4 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Sticker variant="sun" tilt="slight-left">
              DESIGN SYSTEM v1.0
            </Sticker>
            <Sticker variant="mint" tilt="slight-right">
              WCAG 2.1 AA COMPLIANT
            </Sticker>
          </div>
          <Heading as="h1" size="display">
            RedPledge Component Kit
          </Heading>
          <p className="text-ink/80 font-body max-w-3xl text-xl leading-relaxed">
            Friendly neo-brutalist component architecture inspired by Gumroad
            with our own identity. 2.5px ink borders, hard offset zero-blur
            shadows, flat colored section blocks, 12 to 16px radii, and
            45-degree diagonal motifs.
          </p>
        </header>

        {/* 1. BUTTONS */}
        <section className="space-y-6" aria-labelledby="buttons-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="buttons-heading">
              1. Buttons
            </Heading>
            <Badge variant="red">Interactive</Badge>
          </div>
          <p className="text-ink/75 font-body text-sm">
            Variants (primary, secondary, ghost), sizes (sm, md, lg), disabled
            state, and tactile press-down effect where the hard shadow collapses
            on hover and active.
          </p>

          <Card variant="white" shadow="md">
            <div className="space-y-8">
              <div>
                <h4 className="text-maroon mb-4 font-mono text-xs font-bold tracking-wider uppercase">
                  Variants &amp; States
                </h4>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                  <Button variant="primary" disabled>
                    Disabled Primary
                  </Button>
                  <Button variant="secondary" disabled>
                    Disabled Secondary
                  </Button>
                </div>
              </div>

              <div>
                <h4 className="text-maroon mb-4 font-mono text-xs font-bold tracking-wider uppercase">
                  Size Scale
                </h4>
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="sm">Small (sm)</Button>
                  <Button size="md">Medium (md)</Button>
                  <Button size="lg">Large (lg)</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* 2. CARDS */}
        <section className="space-y-6" aria-labelledby="cards-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="cards-heading">
              2. Cards
            </Heading>
            <Badge variant="sun">Containers</Badge>
          </div>
          <p className="text-ink/75 font-body text-sm">
            Neo-brutalist cards featuring 2.5px solid ink borders, hard offset
            shadows, and brand color blocks.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card variant="white" shadow="md">
              <CardHeader>
                <Badge variant="mint" className="mb-2 w-fit">
                  DIVISION 01
                </Badge>
                <CardTitle>AI &amp; Automation</CardTitle>
                <CardDescription>
                  Custom n8n workflows, CRM pipelines, and intelligent chatbots.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-ink/80 text-sm">
                  End-to-end automation agents designed for high operational
                  velocity and fault-tolerant execution.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="primary" size="sm" className="w-full">
                  Explore Division
                </Button>
              </CardFooter>
            </Card>

            <Card variant="sun" shadow="lg">
              <CardHeader>
                <Badge variant="red" className="mb-2 w-fit">
                  DIVISION 02
                </Badge>
                <CardTitle>Web &amp; SaaS</CardTitle>
                <CardDescription>
                  Full-stack platforms built with Next.js, TypeScript, and
                  modern APIs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-ink/80 text-sm">
                  Internationalization-ready dashboards with sub-second load
                  times and zero cumulative layout shift.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" size="sm" className="w-full">
                  Explore Division
                </Button>
              </CardFooter>
            </Card>

            <Card variant="maroon" shadow="md">
              <CardHeader>
                <Badge variant="blush" className="mb-2 w-fit">
                  ENTERPRISE
                </Badge>
                <CardTitle className="text-white">Custom Software</CardTitle>
                <CardDescription className="text-white/80">
                  Tailored microservices, secure backend systems, and APIs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-white/85">
                  High-assurance code designed for banks, fintechs, and scaling
                  technical infrastructure.
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="primary"
                  size="sm"
                  className="bg-red text-ink hover:bg-coral w-full"
                >
                  Book A Call
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* 3. BADGES & STICKERS */}
        <section className="space-y-6" aria-labelledby="badges-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="badges-heading">
              3. Badges &amp; Stickers
            </Heading>
            <Badge variant="blush">Motifs</Badge>
          </div>

          <Card variant="white" shadow="md" className="space-y-8">
            <div>
              <h4 className="text-maroon mb-4 font-mono text-xs font-bold tracking-wider uppercase">
                Flat Badges (Standard &amp; Pill)
              </h4>
              <div className="flex flex-wrap gap-3">
                <Badge variant="sun">Sun Badge</Badge>
                <Badge variant="mint">Mint Badge</Badge>
                <Badge variant="red">Red Badge</Badge>
                <Badge variant="pink">Pink Badge</Badge>
                <Badge variant="blush">Blush Badge</Badge>
                <Badge variant="maroon">Maroon Badge</Badge>
                <Badge variant="ink">Ink Badge</Badge>
                <Badge variant="paper">Paper Badge</Badge>
                <Badge variant="mint" pill>
                  Pill Format
                </Badge>
                <Badge variant="sun" pill>
                  Online Status
                </Badge>
              </div>
            </div>

            <div>
              <h4 className="text-maroon mb-4 font-mono text-xs font-bold tracking-wider uppercase">
                Rotated Stickers (Neo-brutalist Gumroad Badges)
              </h4>
              <div className="flex flex-wrap items-center gap-6 py-2">
                <Sticker variant="sun" tilt="left">
                  TILT LEFT (-3°)
                </Sticker>
                <Sticker variant="mint" tilt="right">
                  TILT RIGHT (+3°)
                </Sticker>
                <Sticker variant="red" tilt="slight-left">
                  HOT OFFER
                </Sticker>
                <Sticker variant="pink" tilt="slight-right">
                  NEW ARRIVAL
                </Sticker>
                <Sticker variant="blush" tilt="none">
                  NO ROTATION
                </Sticker>
              </div>
            </div>
          </Card>
        </section>

        {/* 4. FORM CONTROLS: INPUT, TEXTAREA, SELECT, LABEL, FIELD ERROR */}
        <section className="space-y-6" aria-labelledby="forms-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="forms-heading">
              4. Form Controls
            </Heading>
            <Badge variant="mint">Accessible Forms</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Standard Form States */}
            <Card variant="white" shadow="md" className="space-y-5">
              <h4 className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                Normal &amp; Active States
              </h4>

              <div className="space-y-2">
                <Label htmlFor="standard-name" required>
                  Full Name
                </Label>
                <Input
                  id="standard-name"
                  placeholder="Alex Morgan"
                  defaultValue="Jordan Vance"
                />
              </div>

              <div className="space-y-2">
                <Label id="division-select-label" required>
                  Division Required
                </Label>
                <Select defaultValue="ai">
                  <SelectTrigger aria-labelledby="division-select-label">
                    <SelectValue placeholder="Select division" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ai">
                      AI &amp; Workflow Automation
                    </SelectItem>
                    <SelectItem value="web">
                      Web &amp; SaaS Development
                    </SelectItem>
                    <SelectItem value="apps">
                      Mobile Apps (iOS &amp; Android)
                    </SelectItem>
                    <SelectItem value="custom">
                      Custom Software Engineering
                    </SelectItem>
                    <SelectItem value="support">
                      Ongoing Support &amp; Maintenance
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="standard-message">
                  Project Scope &amp; Deliverables
                </Label>
                <Textarea
                  id="standard-message"
                  placeholder="Outline your milestones, timeline, and tech stack expectations..."
                  rows={3}
                />
              </div>
            </Card>

            {/* Error & Disabled States */}
            <Card variant="paper" shadow="md" className="space-y-5">
              <h4 className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                Error &amp; Disabled States
              </h4>

              <div className="space-y-1">
                <Label htmlFor="err-email" required>
                  Work Email (Error State)
                </Label>
                <Input
                  id="err-email"
                  error
                  defaultValue="invalid-email-address"
                  aria-describedby="err-email-msg"
                />
                <FieldError id="err-email-msg">
                  Please provide a valid company email domain.
                </FieldError>
              </div>

              <div className="space-y-1">
                <Label htmlFor="err-textarea">
                  Project Brief (Error State)
                </Label>
                <Textarea
                  id="err-textarea"
                  error
                  defaultValue="Too short"
                  aria-describedby="err-textarea-msg"
                />
                <FieldError id="err-textarea-msg">
                  Project brief must contain at least 20 characters.
                </FieldError>
              </div>

              <div className="space-y-2 pt-2">
                <Label htmlFor="disabled-input">Disabled Control</Label>
                <Input
                  id="disabled-input"
                  disabled
                  defaultValue="System Assigned: US-EAST-01"
                />
              </div>
            </Card>
          </div>
        </section>

        {/* 5. ACCORDION */}
        <section className="space-y-6" aria-labelledby="accordion-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="accordion-heading">
              5. Accordion (FAQ / Disclosures)
            </Heading>
            <Badge variant="sun">Keyboard Operable</Badge>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-1"
            className="w-full"
          >
            <AccordionItem value="faq-1">
              <AccordionTrigger>
                What tech stack does RedPledge build on?
              </AccordionTrigger>
              <AccordionContent>
                We specialize in Next.js 16 with App Router, strict TypeScript,
                Tailwind v4, Radix primitives, and scalable cloud runtimes on
                Vercel and AWS. All client interfaces feature responsive,
                accessible neo-brutalist styling.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-2">
              <AccordionTrigger>
                How are projects scoped and priced?
              </AccordionTrigger>
              <AccordionContent>
                We do not use cookie-cutter price tags. We partner directly with
                international enterprise clients across the US and UK to scope
                custom engineering sprints tailored to roadmap requirements.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-3">
              <AccordionTrigger>
                Are keyboard navigation and screen readers supported?
              </AccordionTrigger>
              <AccordionContent>
                Every component is built on top of Radix primitives and verified
                via vitest-axe with 0 violations. Accordions support ArrowDown,
                ArrowUp, Home, End, and Enter/Space controls natively.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-4" disabled>
              <AccordionTrigger>
                Locked / Disabled Section Example
              </AccordionTrigger>
              <AccordionContent>
                This section is currently disabled.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* 6. LOGO VARIANTS */}
        <section className="space-y-6" aria-labelledby="logos-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="logos-heading">
              6. Logo Variants
            </Heading>
            <Badge variant="mint">SVG Inlined</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card variant="white" shadow="md" className="space-y-4 text-center">
              <span className="text-maroon font-mono text-xs font-bold uppercase">
                Full Faceted Variant
              </span>
              <div className="bg-paper/50 border-ink/20 flex items-center justify-center rounded border py-6">
                <Logo
                  variant="full"
                  size={120}
                  accessibleName="RedPledge Full Logo"
                />
              </div>
              <p className="text-ink/70 text-xs">
                Multi-facet vector logo with SVGO optimization (&lt; 15 KB)
              </p>
            </Card>

            <Card variant="white" shadow="md" className="space-y-4 text-center">
              <span className="text-maroon font-mono text-xs font-bold uppercase">
                Simplified Mark (24px Legible)
              </span>
              <div className="bg-paper/50 border-ink/20 flex items-center justify-center gap-6 rounded border py-6">
                <Logo
                  variant="mark"
                  size={48}
                  accessibleName="RedPledge Mark 48px"
                />
                <Logo
                  variant="mark"
                  size={32}
                  accessibleName="RedPledge Mark 32px"
                />
                <Logo
                  variant="mark"
                  size={24}
                  accessibleName="RedPledge Mark 24px"
                />
              </div>
              <p className="text-ink/70 text-xs">
                6 flat polygons (maroon, red, blush) for favicon and micro-UI
              </p>
            </Card>

            <Card variant="white" shadow="md" className="space-y-4 text-center">
              <span className="text-maroon font-mono text-xs font-bold uppercase">
                Monochrome (currentColor)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-paper border-ink text-ink flex items-center justify-center rounded border p-3">
                  <Logo variant="mono" size={36} accessibleName="Mono Light" />
                </div>
                <div className="bg-ink border-ink text-paper flex items-center justify-center rounded border p-3">
                  <Logo variant="mono" size={36} accessibleName="Mono Dark" />
                </div>
              </div>
              <p className="text-ink/70 text-xs">
                Inherits parent text color with facet opacity depth
              </p>
            </Card>
          </div>
        </section>

        {/* 7. PALETTE OVERVIEW */}
        <section className="space-y-6" aria-labelledby="palette-heading">
          <div className="flex items-center gap-3">
            <Heading as="h2" size="h2" id="palette-heading">
              7. Brand Palette &amp; Contrast Matrix
            </Heading>
            <Badge variant="sun">9 Colors</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PALETTE.map((c) => (
              <div
                key={c.hex}
                className="border-ink shadow-hard flex flex-col overflow-hidden rounded-lg border-[2.5px] bg-white"
              >
                <div
                  className={`flex h-24 w-full items-end justify-between p-4 ${c.bgClass} ${c.textClass} border-ink border-b-[2px]`}
                >
                  <span className="font-display text-xl font-black">
                    {c.name}
                  </span>
                  <span className="font-mono text-xs font-bold tracking-wider">
                    {c.hex}
                  </span>
                </div>
                <div className="bg-paper/60 font-body space-y-1 p-4 text-xs">
                  <div className="text-ink font-bold">{c.role}</div>
                  <div className="text-ink/70 font-mono">
                    {c.name === "Ink" && "WCAG vs Paper: 18.7:1 (AAA)"}
                    {c.name === "Paper" && "Default canvas background"}
                    {c.name === "Maroon" && "WCAG vs White: 13.7:1 (AAA)"}
                    {c.name === "Red" &&
                      "WCAG Ink vs Red: 4.85:1 (AA) • White on Red: 4.06:1 (Large text only)"}
                    {c.name === "Coral" && "WCAG Ink vs Coral: 5.64:1 (AA)"}
                    {c.name === "Pink" && "WCAG Ink vs Pink: 7.08:1 (AAA)"}
                    {c.name === "Blush" && "WCAG Ink vs Blush: 14.61:1 (AAA)"}
                    {c.name === "Sun" && "WCAG Ink vs Sun: 14.22:1 (AAA)"}
                    {c.name === "Mint" && "WCAG Ink vs Mint: 13.83:1 (AAA)"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      {/* 8. SECTION COLOR BLOCKS WITH 45° DIAGONAL CUT DIVIDER */}
      <div className="space-y-0 pt-10">
        <Section variant="sun" diagonal="top">
          <Container size="lg" className="space-y-4">
            <Badge variant="ink">SECTION WITH 45° TOP DIAGONAL CUT</Badge>
            <Heading as="h2" size="h1">
              Sun Section Block
            </Heading>
            <p className="text-ink/80 font-body max-w-2xl text-lg">
              This section demonstrates our signature 45-degree angled divider
              cut transitioning seamlessly from the paper canvas into flat color
              blocks.
            </p>
          </Container>
        </Section>

        <Section variant="maroon" diagonal="both" dividerColor="#ffd84d">
          <Container size="lg" className="space-y-4">
            <Badge variant="blush">SECTION WITH BOTH 45° CUTS</Badge>
            <Heading as="h2" size="h1" className="text-white">
              Maroon Section Block
            </Heading>
            <p className="font-body max-w-2xl text-lg text-white/80">
              High-contrast dark section designed for deep brand focus, client
              testimonials, and final call-to-actions.
            </p>
          </Container>
        </Section>

        <Section variant="mint">
          <Container size="lg" className="space-y-4">
            <Badge variant="ink">SECTION FLAT VARIANT</Badge>
            <Heading as="h2" size="h1">
              Mint Operational Section
            </Heading>
            <p className="text-ink/80 font-body max-w-2xl text-lg">
              Standard flat section without diagonal cuts, delivering bold
              neo-brutalist presence.
            </p>
          </Container>
        </Section>
      </div>
    </main>
  );
}
