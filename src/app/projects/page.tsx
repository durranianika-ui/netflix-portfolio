import type { Metadata } from "next";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { ProjectGrid } from "@/components/project/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Eight case studies across commercial growth, OTA distribution, performance marketing and AI marketing operations.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Featured Projects"
        title="The Catalogue"
        description="Eight case studies drawn from live commercial work across holiday homes, hospitality, real estate, construction and transportation."
      />
      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8">
        <ProjectGrid />
      </section>
    </PageShell>
  );
}
