import { siteMeta } from "../config/site";
import type { FooterContent, HeaderContent } from "../types/site";

const contactAction = {
  href: `mailto:${siteMeta.email}`,
  label: siteMeta.email,
};

export const headerContent: HeaderContent = {
  navItems: [
    { href: "#proof", label: "Our products" },
    { href: "#process", label: "Our approach" },
    { href: "#offers", label: "Support" },
    { href: "https://notabot.srcabc.com/", label: "Notabot" },
    { href: "#contact", label: "Contact" },
  ],
  secondaryAction: { href: "/notabot", label: "About Notabot" },
  contactAction,
};

export const footerContent: FooterContent = {
  summary:
    "Cybersecurity products and support from the team behind Notabot.",
  note:
    "Our own products, built with security in mind and supported by their makers.",
  links: [
    { href: "#proof", label: "Our products" },
    { href: "#process", label: "Our approach" },
    { href: "#offers", label: "Support" },
    { href: "/notabot", label: "Notabot case study" },
    { href: "#contact", label: "Contact" },
    { href: "/privacy", label: "Privacy" },
  ],
  references: [
    { href: "https://github.com/kelaci/orthos", label: "GitHub — ORTHOS" },
    { href: "https://prism.srcabc.com/", label: "Prism" },
    { href: "https://notabot.srcabc.com/", label: "Notabot" },
  ],
  contactAction,
};
