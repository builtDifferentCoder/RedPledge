import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ProofContent } from "@/content/home";

interface ProofSectionProps {
  proof: ProofContent;
}

export function ProofSection({ proof }: ProofSectionProps) {
  const hasTestimonials = Boolean(
    proof?.testimonials && proof.testimonials.length > 0
  );
  const hasMetrics = Boolean(proof?.metrics && proof.metrics.length > 0);
  const hasTrustSignals = Boolean(
    proof?.trustSignals && proof.trustSignals.length > 0
  );

  // Honesty rule: With empty data it must not render at all.
  if (!hasTestimonials && !hasMetrics && !hasTrustSignals) {
    return null;
  }

  return (
    <Section
      data-testid="proof-section"
      variant="mint"
      diagonal="top"
      className="py-20 sm:py-28"
    >
      <Container size="lg">
        <div className="mb-14 flex flex-col items-start gap-4">
          <Badge variant="ink">{proof.eyebrow}</Badge>
          <Heading level={2} className="text-4xl font-black sm:text-5xl">
            {proof.title}
          </Heading>
          <p className="font-body text-ink/80 max-w-xl text-lg">
            {proof.description}
          </p>
        </div>

        {/* Factual Non-Numeric Trust Signals (active when unverified metrics are hidden) */}
        {hasTrustSignals && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {proof.trustSignals?.map((signal) => (
              <Card
                key={signal.title}
                variant={signal.accentVariant}
                className="flex flex-col justify-between"
              >
                <CardHeader>
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant="maroon" pill>
                      {signal.badge}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-ink text-xl font-bold">
                    {signal.title}
                  </CardTitle>
                  <p className="font-body text-ink/85 mt-2 text-sm leading-relaxed">
                    {signal.description}
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}

        {/* {{VERIFY}} Metrics Grid (Hidden unless SHOW_UNVERIFIED_CLAIMS is true) */}
        {hasMetrics && (
          <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {proof.metrics.map((m) => (
              <div
                key={m.label}
                className="border-ink bg-paper shadow-hard flex flex-col justify-between rounded-lg border-[2.5px] p-6"
              >
                <span className="font-display text-maroon text-4xl font-black sm:text-5xl">
                  {m.value}
                </span>
                <div className="mt-4">
                  <span className="font-display text-ink block text-lg font-bold">
                    {m.label}
                  </span>
                  {m.sublabel && (
                    <span className="text-ink/85 mt-1 block font-mono text-xs">
                      {m.sublabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* {{VERIFY}} Testimonials (Hidden unless SHOW_UNVERIFIED_CLAIMS is true) */}
        {hasTestimonials && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {proof.testimonials.map((t) => (
              <Card
                key={t.author}
                variant="paper"
                className="flex flex-col justify-between"
              >
                <CardHeader>
                  <p className="font-body text-ink/90 text-lg leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </CardHeader>
                <CardContent className="border-ink/10 border-t pt-4">
                  <div className="flex items-center gap-3">
                    <div className="border-ink bg-sun font-display text-ink flex h-10 w-10 items-center justify-center rounded-full border-[2px] text-sm font-black">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="font-display text-ink text-base font-bold">
                        {t.author}
                      </CardTitle>
                      <span className="text-ink/85 font-mono text-xs font-medium">
                        {t.role} • {t.company}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
