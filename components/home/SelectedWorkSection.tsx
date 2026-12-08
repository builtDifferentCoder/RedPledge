import Link from "next/link";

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
import { Section } from "@/components/ui/Section";
import type { WorkItem } from "@/content/home";

interface SelectedWorkSectionProps {
  work: WorkItem[];
}

export function SelectedWorkSection({ work }: SelectedWorkSectionProps) {
  if (!work || work.length === 0) {
    return null;
  }

  return (
    <Section variant="blush" diagonal="top" className="py-20 sm:py-28">
      <Container size="lg">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col items-start gap-4">
            <Badge variant="maroon">Case Studies</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              Selected Deliverables
            </Heading>
            <p className="font-body text-ink/80 max-w-xl text-lg">
              A sample of high-impact platforms, automated pipelines, and apps
              engineered for our US and UK partners.
            </p>
          </div>

          <Button asChild variant="primary" size="md" className="shrink-0">
            <Link href="/work">View All Work</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {work.map((item) => (
            <Card
              key={item.slug}
              variant={item.cardVariant}
              className="flex flex-col justify-between"
            >
              <div>
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-maroon font-bold">
                      {item.category}
                    </span>
                    <span className="text-ink/80 font-medium">
                      {item.client}
                    </span>
                  </div>
                  <CardTitle className="font-display text-2xl font-bold">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-ink/85 text-sm">
                    {item.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                  <div className="border-ink shadow-hard-xs rounded-md border-[2px] bg-white p-3">
                    <span className="text-ink/80 block font-mono text-xs font-bold tracking-wider uppercase">
                      Outcome Metric
                    </span>
                    <span className="font-display text-maroon mt-0.5 block text-sm font-black">
                      {item.metric}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border-ink/30 bg-paper/60 text-ink rounded border px-2 py-0.5 font-mono text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="border-ink/10 border-t pt-4">
                <Link
                  href={`/work/${item.slug}`}
                  className="font-display text-ink hover:text-red focus-visible:outline-ink text-sm font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                  aria-label={`Read case study for ${item.title}`}
                >
                  Read Case Study →
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
