"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { NavLink } from "@/content/site";

import { Logo } from "./Logo";
import { Button } from "./ui/Button";

interface MobileNavProps {
  nav: NavLink[];
  cta: {
    primary: NavLink;
    secondary: NavLink;
  };
}

export function MobileNav({ nav, cta }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Open menu"
            className="border-ink bg-paper text-ink shadow-hard-xs hover:bg-sun focus-visible:outline-ink flex h-10 w-10 items-center justify-center rounded-lg border-[2.5px] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="bg-ink/70 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 backdrop-blur-xs transition-opacity duration-200" />
          <Dialog.Content
            className="border-ink bg-paper shadow-hard-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right fixed inset-y-0 right-0 z-50 flex w-full max-w-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain border-l-[2.5px] p-5 transition-transform duration-200 focus:outline-none motion-reduce:transition-none sm:max-w-sm sm:p-6"
            aria-describedby="mobile-nav-description"
          >
            <div>
              {/* Top Bar with Brand Logo and Close Button */}
              <div className="border-ink flex items-center justify-between border-b-[2.5px] pb-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-2.5 focus:outline-none"
                  aria-label="RedPledge - Home"
                >
                  <Logo
                    variant="full"
                    size={30}
                    accessibleName="RedPledge logo"
                    className="transition-transform group-hover:scale-105"
                  />
                  <Dialog.Title className="font-display text-ink text-xl font-black tracking-tight sm:text-2xl">
                    RedPledge
                  </Dialog.Title>
                </Link>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="border-ink bg-paper text-ink shadow-hard-xs hover:bg-coral focus-visible:outline-ink flex h-10 w-10 items-center justify-center rounded-lg border-[2.5px] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    <X className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <p id="mobile-nav-description" className="sr-only">
                Site navigation menu and quick access links
              </p>

              {/* Navigation Links */}
              <nav className="mt-5 flex flex-col gap-2.5" aria-label="Mobile">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-ink/15 hover:border-ink hover:bg-blush hover:shadow-hard-xs focus-visible:outline-ink flex items-center justify-between rounded-lg border-[2px] p-3.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <div className="flex flex-col">
                      <span className="font-display text-ink text-lg font-bold">
                        {item.label}
                      </span>
                      {item.description && (
                        <span className="text-ink/75 font-mono text-xs font-normal">
                          {item.description}
                        </span>
                      )}
                    </div>
                    <span
                      className="text-maroon font-mono text-lg font-bold"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Bottom Call to Actions */}
            <div className="border-ink flex flex-col gap-3 border-t-[2.5px] pt-5">
              <Button asChild variant="primary" size="lg" className="w-full">
                <Link href={cta.primary.href} onClick={() => setOpen(false)}>
                  {cta.primary.label}
                </Link>
              </Button>
              <Button asChild variant="secondary" size="md" className="w-full">
                <Link href={cta.secondary.href} onClick={() => setOpen(false)}>
                  {cta.secondary.label}
                </Link>
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
