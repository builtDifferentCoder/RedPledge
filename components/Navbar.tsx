import Link from "next/link";

import { siteConfig } from "@/content/site";

import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

export function Navbar() {
  return (
    <header className="border-ink bg-paper sticky top-0 z-40 w-full border-b-[2.5px]">
      <Container
        size="lg"
        className="flex h-16 items-center justify-between sm:h-20"
      >
        <Link
          href="/"
          className="group focus-visible:outline-ink flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-3"
          aria-label={`${siteConfig.name} - Home`}
        >
          <Logo
            variant="full"
            size={32}
            accessibleName={`${siteConfig.name} logo`}
            className="transition-transform group-hover:scale-105 sm:h-9 sm:w-9"
          />
          <span className="font-display text-ink text-xl font-black tracking-tight sm:text-2xl">
            RedPledge
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group font-display text-ink hover:text-red focus-visible:outline-ink relative text-base font-bold transition-colors focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>{item.label}</span>
              <span className="bg-red absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-150 group-hover:w-full motion-reduce:transition-none" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" size="sm">
            <Link href={siteConfig.cta.secondary.href}>
              {siteConfig.cta.secondary.label}
            </Link>
          </Button>
          <Button asChild variant="primary" size="sm">
            <Link href={siteConfig.cta.primary.href}>
              {siteConfig.cta.primary.label}
            </Link>
          </Button>
        </div>

        {/* Mobile Navigation Trigger & Dialog */}
        <MobileNav nav={siteConfig.nav} cta={siteConfig.cta} />
      </Container>
    </header>
  );
}
