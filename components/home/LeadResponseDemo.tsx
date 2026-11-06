"use client";

import { CheckCircle2, Cpu, MessageSquare, Zap } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function LeadResponseDemo() {
  return (
    <Card
      variant="paper"
      className="border-ink shadow-hard w-full max-w-lg overflow-hidden border-[2.5px] p-0"
      aria-label="Interactive lead intake to CRM to Slack automation workflow illustration"
    >
      {/* Window Header */}
      <div className="border-ink bg-blush flex items-center justify-between border-b-[2.5px] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className="border-ink bg-red h-3 w-3 rounded-full border"
            aria-hidden="true"
          />
          <span
            className="border-ink bg-sun h-3 w-3 rounded-full border"
            aria-hidden="true"
          />
          <span
            className="border-ink bg-mint h-3 w-3 rounded-full border"
            aria-hidden="true"
          />
          <span className="text-ink ml-2 font-mono text-xs font-bold">
            lead-intake-to-crm-to-slack.pipeline
          </span>
        </div>
        <Badge variant="mint" pill>
          <span className="bg-ink inline-block h-1.5 w-1.5 animate-pulse rounded-full" />
          Active n8n Pipeline
        </Badge>
      </div>

      <div className="flex flex-col gap-4 p-5">
        {/* Step 1: Inbound Lead Intake */}
        <div className="flex gap-3">
          <div className="border-ink bg-sun text-ink shadow-hard-xs flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-[2px]">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="border-ink shadow-hard-xs rounded-lg border-[2px] bg-white p-3">
            <div className="text-ink/85 flex items-center justify-between gap-4 font-mono text-xs">
              <span className="text-ink font-bold">Inbound Web Lead</span>
              <span>10:42:01 AM</span>
            </div>
            <p className="font-body text-ink mt-1 text-xs font-medium">
              &quot;Inquiry from Series A SaaS team looking to automate manual
              customer onboarding &amp; CRM data routing.&quot;
            </p>
          </div>
        </div>

        {/* Step 2: AI Qualification & Enrichment */}
        <div className="flex gap-3">
          <div className="border-ink bg-mint text-ink shadow-hard-xs flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-[2px]">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="border-ink shadow-hard-xs rounded-lg border-[2px] bg-white p-3">
            <div className="text-ink/85 flex items-center justify-between gap-4 font-mono text-xs">
              <span className="text-ink font-bold">n8n AI Orchestrator</span>
              <span>10:42:02 AM</span>
            </div>
            <p className="font-body text-ink mt-1 text-xs font-medium">
              Lead verified: Enriched firmographics, categorized as High-Intent,
              routed to Enterprise pipeline.
            </p>
          </div>
        </div>

        {/* Step 3: Automated Actions Pipeline */}
        <div className="border-ink bg-paper shadow-hard-xs flex flex-col gap-2 rounded-lg border-[2px] p-3">
          <div className="flex items-center justify-between">
            <span className="text-ink flex items-center gap-1.5 font-mono text-xs font-bold">
              <Zap className="text-maroon h-3.5 w-3.5" aria-hidden="true" />
              Automated Dispatches
            </span>
            <span className="text-maroon font-mono text-xs font-bold">
              Runtime: 1.2s
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1 font-mono text-xs sm:grid-cols-3">
            <div className="border-ink text-ink flex items-center gap-1.5 rounded border bg-white px-2 py-1 font-medium">
              <CheckCircle2
                className="text-maroon h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>CRM Ingested</span>
            </div>
            <div className="border-ink text-ink flex items-center gap-1.5 rounded border bg-white px-2 py-1 font-medium">
              <CheckCircle2
                className="text-maroon h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Slack Pinged</span>
            </div>
            <div className="border-ink text-ink flex items-center gap-1.5 rounded border bg-white px-2 py-1 font-medium">
              <CheckCircle2
                className="text-maroon h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Cal Invite Sent</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
