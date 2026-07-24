import type { Certification } from "@/types";

/** Source: final CV — Certifications, complete list. */
export const certifications: Certification[] = [
  { name: "Ads Search", issuer: "Google", status: "Completed" },
  { name: "Ads Display", issuer: "Google", status: "Completed" },
  { name: "Ads Video", issuer: "Google", status: "Completed" },
  { name: "Ads Measurement", issuer: "Google", status: "Completed" },
  { name: "Google Analytics 4 (GA4)", issuer: "Google", status: "Completed" },
  { name: "Tag Manager Fundamentals", issuer: "Google", status: "Completed" },
  { name: "Looker Studio", issuer: "Google", status: "Completed" },

  { name: "Inbound Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Digital Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Content Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Social Media Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Email Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "SEO", issuer: "HubSpot", status: "Completed" },
  { name: "AI for Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Revenue Operations", issuer: "HubSpot", status: "Completed" },

  { name: "Meta Blueprint", issuer: "Meta", status: "Completed" },
  { name: "Semrush SEO Fundamentals", issuer: "Semrush", status: "Completed" },
  { name: "Semrush Technical SEO", issuer: "Semrush", status: "Completed" },
  { name: "Ahrefs SEO Course", issuer: "Ahrefs", status: "Completed" },
  { name: "Microsoft Clarity", issuer: "Microsoft", status: "Completed" },
  { name: "Booking.com Partner Academy", issuer: "Booking.com", status: "Completed" },
  { name: "PriceLabs University", issuer: "PriceLabs", status: "Completed" },
  { name: "SiteMinder Learning Hub", issuer: "SiteMinder", status: "Completed" },
  { name: "n8n Fundamentals", issuer: "n8n", status: "Completed" },
  { name: "Microsoft AI Skills Challenge", issuer: "Microsoft", status: "Completed" },

  {
    name: "Diploma in Generative AI Prompt Engineering & Neuro Marketing",
    issuer: "The Knowledge Academy",
    status: "In Progress",
    note: "Expected 2026",
  },
];

export const completedCertifications = certifications.filter(
  (c) => c.status === "Completed",
);
export const inProgressCertifications = certifications.filter(
  (c) => c.status === "In Progress",
);

export const certificationsByIssuer = certifications.reduce<
  Record<string, Certification[]>
>((acc, c) => {
  (acc[c.issuer] ||= []).push(c);
  return acc;
}, {});
