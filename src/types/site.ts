import { z } from "zod";

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type SocialLink = {
  name: "LinkedIn" | "Behance" | "Medium" | "Twitter";
  href: string;
  iconSrc: string;
};

export type CompanyLogo = {
  name: string;
  href: string;
  logoSrc: string;
  logoWidth?: number;
};

export type HighlightItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  iconSrc: string;
  external?: boolean;
};

export type WorkCategory = "case-study" | "article" | "side-project" | "event";

export type ProjectStatus = "public" | "restricted" | "coming-soon";

export type WorkCardTheme =
  | "default"
  | "dark"
  | "blue"
  | "red"
  | "green"
  | "orange"
  | "white";

export type WorkCard = {
  id: string;
  sectionId: string;
  category: WorkCategory;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  imageSrc: string;
  external?: boolean;
  status?: ProjectStatus;
  theme?: WorkCardTheme;
  stats?: Array<{
    label: string;
    value: string;
  }>;
};

export type WorkSection = {
  id: string;
  title: string;
  category: WorkCategory;
};

export type HeroContent = {
  headline: string;
  subcopy: string;
  imageSrc: string;
  imageAlt: string;
};

export type ContactConfig = {
  title: string;
  subtitle: string;
};

export const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(10).max(2000),
});

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export type ContactResult =
  | { ok: true }
  | {
      ok: false;
      error: string;
    };

export type ProjectPage = {
  slug: string;
  status: ProjectStatus;
  title: string;
  subtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  role: string;
  timeline: string;
  team: string;
  context: string;
  impact: Array<{ label: string; value: string }>;
  process: string[];
  outcome: string;
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
};
