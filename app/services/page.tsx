import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore our five technology divisions.",
};

export default function ServicesPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          Our Services & Divisions
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-lg">
          Full-service engineering across AI automation, web applications,
          mobile platforms, custom software, and 24/7 support.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div
            id="ai-automation"
            className="border-ink shadow-hard rounded-lg border-[2.5px] bg-white p-6"
          >
            <h2 className="font-display text-xl font-bold">
              AI & Workflow Automation
            </h2>
            <p className="text-ink/80 mt-2 text-sm">
              n8n, CRM pipelines, autonomous chatbots, and custom agentic
              workflows.
            </p>
          </div>
          <div
            id="web-development"
            className="border-ink shadow-hard rounded-lg border-[2.5px] bg-white p-6"
          >
            <h2 className="font-display text-xl font-bold">Web Development</h2>
            <p className="text-ink/80 mt-2 text-sm">
              SaaS platforms, dynamic web applications, and analytics
              dashboards.
            </p>
          </div>
          <div
            id="app-development"
            className="border-ink shadow-hard rounded-lg border-[2.5px] bg-white p-6"
          >
            <h2 className="font-display text-xl font-bold">App Development</h2>
            <p className="text-ink/80 mt-2 text-sm">
              Native iOS, Android, and cross-platform Flutter mobile
              applications.
            </p>
          </div>
          <div
            id="custom-software"
            className="border-ink shadow-hard rounded-lg border-[2.5px] bg-white p-6"
          >
            <h2 className="font-display text-xl font-bold">Custom Software</h2>
            <p className="text-ink/80 mt-2 text-sm">
              Enterprise backends, resilient APIs, and legacy system
              integrations.
            </p>
          </div>
          <div
            id="support-maintenance"
            className="border-ink shadow-hard rounded-lg border-[2.5px] bg-white p-6"
          >
            <h2 className="font-display text-xl font-bold">
              Support & Maintenance
            </h2>
            <p className="text-ink/80 mt-2 text-sm">
              Continuous monitoring, security patches, SLA compliance, and
              optimization.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
