import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { generateBreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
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
    title: `${work.title} | Case Study`,
    description: work.summary,
    alternates: {
      canonical: `/work/${work.slug}`,
    },
    openGraph: {
      title: `${work.title} | ${siteConfig.name}`,
      description: work.summary,
      url: `/work/${work.slug}`,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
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

  const breadcrumbsJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: work.title, path: `/work/${work.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <WorkDetailTemplate work={work} />
    </>
  );
}
