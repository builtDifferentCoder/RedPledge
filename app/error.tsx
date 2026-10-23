"use client";

import Link from "next/link";
import { useEffect } from "react";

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
import { Sticker } from "@/components/ui/Sticker";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log unexpected client error to monitoring in production
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <Container size="sm">
        <Card variant="paper" className="relative text-center">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2">
            <Sticker variant="red" tilt="left">
              System Alert
            </Sticker>
          </div>

          <CardHeader className="pt-8">
            <span className="text-maroon font-mono text-xs font-bold tracking-widest uppercase">
              Unhandled Exception
            </span>
            <CardTitle className="font-display text-ink text-3xl font-black sm:text-4xl">
              Something went wrong
            </CardTitle>
            <CardDescription className="text-ink/80 mx-auto max-w-sm text-base">
              An unexpected runtime error occurred while processing this
              request.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="border-ink/20 bg-blush/30 text-ink/70 rounded-lg border-[2px] p-4 font-mono text-xs">
              {error.digest
                ? `Digest: ${error.digest}`
                : "Error has been captured for engineering review."}
            </div>
          </CardContent>

          <CardFooter className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => reset()}
            >
              Try Again
            </Button>
            <Button asChild variant="secondary" size="md">
              <Link href="/">Back to Homepage</Link>
            </Button>
          </CardFooter>
        </Card>
      </Container>
    </div>
  );
}
