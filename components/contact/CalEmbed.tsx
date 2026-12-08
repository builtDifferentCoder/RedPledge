"use client";

import { Calendar, ExternalLink, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export interface CalEmbedProps {
  calLink?: string;
  className?: string;
  initialLoaded?: boolean;
}

export function CalEmbed({
  calLink,
  className,
  initialLoaded = false,
}: CalEmbedProps) {
  const [isActivated, setIsActivated] = useState(initialLoaded);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const activeLink =
    calLink || process.env.NEXT_PUBLIC_CAL_LINK || "redpledge/discovery-call";
  const cleanLink = activeLink.replace(/^\//, "");
  const calEmbedUrl = `https://cal.com/${cleanLink}?embed=true`;

  useEffect(() => {
    if (isActivated && isLoading) {
      // Safety timeout: dismiss loading overlay after 3.5s so iframe is visible even if onLoad event is suppressed by cross-origin policy
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isActivated, isLoading]);

  const handleActivate = () => {
    setIsActivated(true);
    setIsLoading(true);
    setHasError(false);
  };

  return (
    <Card
      variant="paper"
      className={cn(
        "border-ink shadow-hard-md overflow-hidden border-[2.5px] p-0",
        className
      )}
    >
      <CardHeader className="border-ink bg-mint/20 mb-0 border-b-[2.5px] px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <CardTitle className="font-display text-ink flex items-center gap-2 text-xl leading-tight font-bold">
              <Calendar
                className="text-maroon h-5 w-5 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
              Direct Discovery Call
            </CardTitle>
            <CardDescription className="text-ink/80 mt-2 text-sm">
              Prefer speaking directly? Schedule a 30-minute technical
              consultation with our engineering partners.
            </CardDescription>
          </div>
          <a
            href={`https://cal.com/${cleanLink}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-maroon focus-visible:ring-ink inline-flex shrink-0 items-center gap-1.5 self-start rounded font-mono text-xs font-bold whitespace-nowrap hover:underline focus-visible:ring-2 focus-visible:outline-none sm:mt-1"
            aria-label="Open in Tab on Cal.com (opens in new window)"
          >
            <span>Open in Tab</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </CardHeader>

      <CardContent className="flex min-h-[420px] flex-col items-center justify-center p-4 sm:p-6">
        {!isActivated ? (
          <div className="max-w-md py-8 text-center">
            <div className="border-ink bg-blush shadow-hard-xs mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border-[2.5px]">
              <Calendar
                className="text-ink h-8 w-8 stroke-[2.5]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-ink text-xl font-bold">
              Interactive Calendar
            </h3>
            <p className="font-body text-ink/80 mt-2 mb-6 text-sm">
              To keep page load instantaneous and respect privacy, our Cal.com
              booking interface is loaded on demand.
            </p>
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={handleActivate}
              className="w-full gap-2 px-4 text-sm sm:w-auto sm:px-7 sm:text-base"
              data-testid="load-cal-embed-button"
            >
              <Calendar
                className="h-4 w-4 max-[359px]:hidden"
                aria-hidden="true"
              />
              Load Booking Calendar
            </Button>
          </div>
        ) : (
          <div className="relative flex h-full min-h-[600px] w-full flex-col items-center">
            {isLoading && (
              <div
                className="bg-paper/80 absolute inset-0 z-10 flex flex-col items-center justify-center"
                aria-live="polite"
              >
                <Loader2
                  className="text-maroon h-8 w-8 animate-spin stroke-[2.5]"
                  aria-hidden="true"
                />
                <p className="text-ink mt-3 font-mono text-xs font-bold">
                  Connecting to Cal.com...
                </p>
              </div>
            )}

            {hasError ? (
              <div className="max-w-md py-12 text-center">
                <p className="text-red mb-2 text-base font-bold">
                  Unable to load calendar inline.
                </p>
                <p className="text-ink/80 mb-4 text-sm">
                  Your browser privacy settings or network may block third-party
                  calendar embeds.
                </p>
                <a
                  href={`https://cal.com/${cleanLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-ink bg-sun text-ink shadow-hard-xs inline-flex items-center justify-center rounded-md border-[2.5px] px-4 py-2 font-bold transition-transform hover:translate-x-[1px] hover:translate-y-[1px]"
                >
                  Book on Cal.com directly &rarr;
                </a>
              </div>
            ) : (
              <>
                <iframe
                  src={calEmbedUrl}
                  title="RedPledge Discovery Call Calendar"
                  className="h-[650px] w-full rounded-md border-0"
                  allow="camera; microphone; autoplay; fullscreen; payment"
                  onLoad={() => setIsLoading(false)}
                  onError={() => {
                    setIsLoading(false);
                    setHasError(true);
                  }}
                  data-testid="cal-iframe"
                />
                <div className="mt-3 text-center sm:hidden">
                  <a
                    href={`https://cal.com/${cleanLink}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-maroon font-mono text-xs font-bold underline"
                  >
                    Open directly on Cal.com &rarr;
                  </a>
                </div>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
