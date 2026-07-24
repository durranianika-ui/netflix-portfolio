import type { Certification } from "@/types";

/**
 * "Recently Released" row.
 * Source: CV — Certifications section, complete list.
 */
export const certifications: Certification[] = [
  // Google
  { name: "Google Ads Search", issuer: "Google", status: "Completed" },
  { name: "Google Ads Display", issuer: "Google", status: "Completed" },
  { name: "Google Ads Video", issuer: "Google", status: "Completed" },
  { name: "Google Ads Measurement", issuer: "Google", status: "Completed" },
  { name: "Google Analytics 4 (GA4)", issuer: "Google", status: "Completed" },
  { name: "Tag Manager Fundamentals", issuer: "Google", status: "Completed" },
  { name: "Looker Studio", issuer: "Google", status: "Completed" },

  // HubSpot
  { name: "Inbound Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Digital Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Content Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Social Media Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Email Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "SEO", issuer: "HubSpot", status: "Completed" },
  { name: "AI for Marketing", issuer: "HubSpot", status: "Completed" },
  { name: "Revenue Operations", issuer: "HubSpot", status: "Completed" },

  // Meta
  { name: "Meta Blueprint", issuer: "Meta", status: "Completed" },

  // SEO & Analytics
  { name: "Semrush SEO Fundamentals", issuer: "Semrush", status: "Completed" },
  { name: "Semrush Technical SEO", issuer: "Semrush", status: "Completed" },
  { name: "Ahrefs SEO Course", issuer: "Ahrefs", status: "Completed" },
  { name: "Microsoft Clarity", issuer: "Microsoft", status: "Completed" },

  // Hospitality & Distribution
  { name: "Booking.com Partner Academy", issuer: "Booking.com", status: "Completed" },
  { name: "PriceLabs University", issuer: "PriceLabs", status: "Completed" },
  { name: "SiteMinder Learning Hub", issuer: "SiteMinder", status: "Completed" },

  // AI & Automation
  { name: "n8n Fundamentals", issuer: "n8n", status: "Completed" },
  { name: "Microsoft AI Skills Challenge", issuer: "Microsoft", status: "Completed" },

  // In progress
  {
    name: "Diploma in Generative AI Prompt Engineering & Neuro Marketing",
    issuer: "The Knowledge Academy",
    status: "In Progress",
    note: "Expected 2026",
  },
];

export const certificationsByIssuer = certifications.reduce<
  Record<string, Certification[]>
>((acc, cert) => {
  (acc[cert.issuer] ||= []).push(cert);
  return acc;
}, {});
