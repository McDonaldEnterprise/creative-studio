import config from "@/content/site.config.json";

export type SectionCopy = {
  nav: string;
  title: string;
  text: string;
};

export type SiteConfig = {
  brandName: string;
  logoText: string;
  tagline: string;
  kicker: string;
  legalName: string;
  domain: string;
  contactEmail: string;
  sections: {
    video: SectionCopy;
    art: SectionCopy;
    music: SectionCopy;
    clients: SectionCopy;
    services: SectionCopy;
    contact: SectionCopy;
  };
};

export const site: SiteConfig = config;

export function logoLabel() {
  return site.logoText.trim() || site.brandName;
}

export function siteUrl() {
  const domain = site.domain.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  return `https://${domain}`;
}

export function navLinks() {
  const sections = site.sections;
  return [
    { href: "/#video", label: sections.video.nav },
    { href: "/#art", label: sections.art.nav },
    { href: "/#music", label: sections.music.nav },
    { href: "/#clients", label: sections.clients.nav },
    { href: "/#services", label: sections.services.nav },
    { href: "/#contact", label: sections.contact.nav },
  ];
}

export function mailtoHref(value: string) {
  const email = value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return `mailto:${email}`;
}
