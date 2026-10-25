import { z } from "zod";

export const NavLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  description: z.string().optional(),
});

export const SocialLinkSchema = z.object({
  platform: z.string().min(1),
  href: z.string().url(),
  label: z.string().min(1),
});

export const FooterGroupSchema = z.object({
  title: z.string().min(1),
  links: z.array(NavLinkSchema),
});

export const SiteConfigSchema = z.object({
  name: z.string().min(1),
  legalName: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  copyrightYear: z.number().default(2026),
  url: z.string().url(),
  contactEmail: z.string().email(),
  nav: z.array(NavLinkSchema),
  cta: z.object({
    primary: NavLinkSchema,
    secondary: NavLinkSchema,
  }),
  footer: z.object({
    divisions: FooterGroupSchema,
    company: FooterGroupSchema,
    legal: FooterGroupSchema,
  }),
  socials: z.array(SocialLinkSchema),
});

export type NavLink = z.infer<typeof NavLinkSchema>;
export type SocialLink = z.infer<typeof SocialLinkSchema>;
export type FooterGroup = z.infer<typeof FooterGroupSchema>;
export type SiteConfig = z.infer<typeof SiteConfigSchema>;

export const siteConfig: SiteConfig = SiteConfigSchema.parse({
  name: "RedPledge",
  legalName: "RedPledge Agency Ltd",
  tagline: "Full-Service Tech Agency",
  description:
    "Engineering robust AI automation, high-performance web applications, mobile platforms, and enterprise software systems.",
  url: "https://redpledge.tech",
  contactEmail: "awais@support.redpledge.tech",
  nav: [
    {
      label: "Services",
      href: "/services",
      description: "Our 5 core tech divisions",
    },
    {
      label: "Work",
      href: "/work",
      description: "Case studies and deliverables",
    },
    {
      label: "About",
      href: "/about",
      description: "Team, philosophy, and standards",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Get in touch or start a project",
    },
  ],
  cta: {
    primary: {
      label: "Start a project",
      href: "/contact",
    },
    secondary: {
      label: "Book a call",
      href: "/book-a-call",
    },
  },
  footer: {
    divisions: {
      title: "Divisions",
      links: [
        { label: "AI & Workflow Automation", href: "/services#ai-automation" },
        { label: "Web Development", href: "/services#web-development" },
        { label: "App Development", href: "/services#app-development" },
        { label: "Custom Software", href: "/services#custom-software" },
        { label: "Ongoing Support", href: "/services#support-maintenance" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { label: "Services", href: "/services" },
        { label: "Work", href: "/work" },
        { label: "Industries", href: "/industries" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Styleguide", href: "/styleguide" },
      ],
    },
    legal: {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  },
  socials: [
    {
      platform: "GitHub",
      href: "https://github.com/redpledge",
      label: "RedPledge GitHub",
    },
    {
      platform: "LinkedIn",
      href: "https://linkedin.com/company/redpledge",
      label: "RedPledge LinkedIn",
    },
    {
      platform: "X",
      href: "https://x.com/redpledge",
      label: "RedPledge on X (Twitter)",
    },
  ],
});
