import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMetaInput = {
  title?: string;
  description?: string;
  path?: string;
};

/** Builds per-page metadata that inherits the site defaults from the root layout. */
export function pageMetadata({ title, description, path = "/" }: PageMetaInput = {}): Metadata {
  const desc = description ?? site.description;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} · ${site.name}` : `${site.name} · ${site.role}`,
      description: desc,
      url: path,
    },
    twitter: {
      title: title ? `${title} · ${site.name}` : `${site.name} · ${site.role}`,
      description: desc,
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: site.brand,
    title: `${site.name} · ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { email: false, telephone: false, address: false },
};

/** schema.org Person data for search engines. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Kano", addressCountry: "NG" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Bayero University Kano" },
    sameAs: [site.github, site.linkedin],
    knowsAbout: ["Software Engineering", "Next.js", "Node.js", "TypeScript", "React Native", "MongoDB", "Applied AI"],
  };
}
