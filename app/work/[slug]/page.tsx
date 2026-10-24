import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { WorkDetailTemplate } from "@/components/work/WorkDetailTemplate";
import { siteConfig } from "@/content/site";
import { getAllWorkSlugs, getWorkEntryBySlug } from "@/content/work";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getAllWorkSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkEntryBySlug(slug);

  if (!work) {
    notFound();
  }

  return {
    title: `${work.title} | Case Study | ${siteConfig.name}`,
    description: work.summary,
    openGraph: {
      title: `${work.title} | ${siteConfig.name}`,
      description: work.summary,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const work = getWorkEntryBySlug(slug);

  if (!work) {
    notFound();
  }

  return <WorkDetailTemplate work={work} />;
}
