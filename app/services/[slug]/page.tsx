import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  generateBreadcrumbJsonLd,
  generateServiceJsonLd,
  JsonLd,
} from "@/components/seo/JsonLd";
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
    title: service.title,
    description: service.oneLinePitch,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.oneLinePitch,
      url: `/services/${service.slug}`,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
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

  const serviceJsonLd = generateServiceJsonLd({
    title: service.title,
    pitch: service.oneLinePitch,
    slug: service.slug,
  });

  const breadcrumbsJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbsJsonLd} />
      <ServiceDetailTemplate service={service} />
    </>
  );
}
