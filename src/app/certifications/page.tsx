import type { Metadata } from "next";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { CarouselRow } from "@/components/rows/CarouselRow";
import { CertCard } from "@/components/rows/RowCards";
import { certifications, certificationsByIssuer } from "@/data/certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Google, HubSpot, Meta, Semrush, Ahrefs, Booking.com, PriceLabs, SiteMinder, n8n and Microsoft certifications.",
};

export default function CertificationsPage() {
  const completed = certifications.filter((c) => c.status === "Completed");
  const inProgress = certifications.filter((c) => c.status === "In Progress");
  const issuers = Object.keys(certificationsByIssuer);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Recently Released"
        title="Certifications"
        description={`${completed.length} completed certifications across ${issuers.length} issuers, plus ${inProgress.length} in progress.`}
      />

      <div className="pb-8">
        <CarouselRow title="Recently Released">
          {certifications.map((c, i) => (
            <CertCard key={`${c.issuer}-${c.name}`} cert={c} index={i} />
          ))}
        </CarouselRow>
      </div>

      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8">
        {issuers.map((issuer) => (
          <div key={issuer} className="border-b border-white/8 py-10 last:border-b-0">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-sm tracking-[0.2em] text-accent uppercase">{issuer}</h2>
              <span className="text-[11px] text-white/25">
                {certificationsByIssuer[issuer].length}
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {certificationsByIssuer[issuer].map((c) => (
                <div
                  key={c.name}
                  className="glass flex items-start justify-between gap-4 rounded-lg p-5"
                >
                  <p className="text-sm leading-snug text-white/80">{c.name}</p>
                  <span
                    className={`shrink-0 text-[10px] tracking-[0.18em] uppercase ${
                      c.status === "Completed" ? "text-emerald-400/70" : "text-gold"
                    }`}
                  >
                    {c.status === "Completed" ? "Done" : (c.note ?? "In progress")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
