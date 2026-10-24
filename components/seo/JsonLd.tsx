import { siteConfig } from "@/content/site";

export interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

/**
 * Organization Schema for the Home page
 */
export function generateOrganizationJsonLd() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: baseUrl,
    logo: `${baseUrl}/brand/redPledge-logo-full.svg`,
    description: siteConfig.description,
    sameAs: siteConfig.socials.map((s) => s.href),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "technical consulting",
      email: siteConfig.contactEmail,
      availableLanguage: ["English"],
    },
  };
}

/**
 * Service Schema for individual Service pages
 */
export function generateServiceJsonLd(service: {
  title: string;
  pitch: string;
  slug: string;
}) {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.pitch,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: baseUrl,
    },
    url: `${baseUrl}/services/${service.slug}`,
    areaServed: ["US", "GB", "International"],
  };
}

/**
 * BreadcrumbList Schema for hierarchical navigation
 */
export function generateBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${baseUrl}${item.path}`,
    })),
  };
}
