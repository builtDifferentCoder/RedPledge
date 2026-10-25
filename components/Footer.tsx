import Link from "next/link";

import { siteConfig } from "@/content/site";

import { Logo } from "./Logo";
import { Badge } from "./ui/Badge";
import { Container } from "./ui/Container";

export function Footer() {
  const currentYear = siteConfig.copyrightYear;

  return (
    <footer className="border-ink bg-ink text-paper mt-auto border-t-[2.5px]">
      <Container size="lg" className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Mission column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link
              href="/"
              className="focus-visible:outline-sun inline-flex items-center gap-3 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label={`${siteConfig.name} - Home`}
            >
              <Logo
                variant="full"
                size={34}
                accessibleName={`${siteConfig.name} logo`}
                className="brightness-0 invert"
              />
              <span className="font-display text-paper text-2xl font-black tracking-tight">
                RedPledge
              </span>
            </Link>
            <p className="font-body text-paper/80 max-w-md text-base">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-paper/70 font-mono text-xs font-semibold">
                Direct Inquiry:
              </span>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-sun hover:text-blush focus-visible:outline-sun font-mono text-sm font-bold underline underline-offset-4 transition-colors focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {siteConfig.contactEmail}
              </a>
            </div>

            {/* Social Links */}
            <div
              className="flex flex-wrap items-center gap-3 pt-3"
              aria-label="Social media links"
            >
              {siteConfig.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-paper/40 bg-ink text-paper hover:border-sun hover:bg-sun hover:text-ink focus-visible:outline-sun rounded-md border-[2px] px-3 py-1 font-mono text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2"
                  aria-label={social.label}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Divisions */}
            <div>
              <h2 className="font-display text-sun text-sm font-black tracking-wider uppercase">
                {siteConfig.footer.divisions.title}
              </h2>
              <ul className="font-body mt-4 flex flex-col gap-2.5 text-sm">
                {siteConfig.footer.divisions.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-paper/80 hover:text-paper focus-visible:outline-sun underline-offset-4 transition-colors hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h2 className="font-display text-sun text-sm font-black tracking-wider uppercase">
                {siteConfig.footer.company.title}
              </h2>
              <ul className="font-body mt-4 flex flex-col gap-2.5 text-sm">
                {siteConfig.footer.company.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-paper/80 hover:text-paper focus-visible:outline-sun underline-offset-4 transition-colors hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="font-display text-sun text-sm font-black tracking-wider uppercase">
                {siteConfig.footer.legal.title}
              </h2>
              <ul className="font-body mt-4 flex flex-col gap-2.5 text-sm">
                {siteConfig.footer.legal.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-paper/80 hover:text-paper focus-visible:outline-sun underline-offset-4 transition-colors hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-paper/20 mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
          <p className="text-paper/60 font-mono text-xs">
            © {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="mint">Global Delivery (US & UK)</Badge>
          </div>
        </div>
      </Container>
    </footer>
  );
}
