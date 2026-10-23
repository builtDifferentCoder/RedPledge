import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getAllServices, getServiceBySlug } from "@/content/services";
import { siteConfig } from "@/content/site";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return {
    title: `${service.title} | ${siteConfig.name}`,
    description: service.oneLinePitch,
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.oneLinePitch,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailTemplate service={service} />;
}
