import Link from "next/link";

import { siteConfig } from "@/content/site";

import { Button } from "./../components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./../components/ui/Card";
import { Container } from "./../components/ui/Container";
import { Sticker } from "./../components/ui/Sticker";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <Container size="sm">
        <Card variant="paper" className="relative text-center">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2">
            <Sticker variant="sun" tilt="right">
              Error 404
            </Sticker>
          </div>

          <CardHeader className="pt-8">
            <span className="text-maroon font-mono text-xs font-bold tracking-widest uppercase">
              Missing Resource
            </span>
            <CardTitle className="font-display text-ink text-4xl font-black sm:text-5xl">
              Page Not Found
            </CardTitle>
            <CardDescription className="text-ink/80 mx-auto max-w-sm text-base">
              The page you are looking for has been relocated, unlinked, or does
              not exist on this server.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="border-ink/20 bg-blush/30 text-ink/70 rounded-lg border-[2px] p-4 font-mono text-xs">
              HTTP 404 • Resource Not Located
            </div>
          </CardContent>

          <CardFooter className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="primary" size="md">
              <Link href="/">Back to Homepage</Link>
            </Button>
            <Button asChild variant="secondary" size="md">
              <Link href={siteConfig.cta.primary.href}>Contact Agency</Link>
            </Button>
          </CardFooter>
        </Card>
      </Container>
    </div>
  );
}
