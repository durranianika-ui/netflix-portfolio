import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectHero } from "@/components/project/ProjectHero";
import {
  Section,
  BulletList,
  MetricsGrid,
  Timeline,
  TechStack,
  RelatedProjects,
} from "@/components/project/ProjectSections";
import { projects, getProject, getRelated } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.overview,
    openGraph: { title: project.title, description: project.overview },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelated(slug);

  return (
    <PageShell>
      <ProjectHero project={project} />

      <div className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8">
        <Section eyebrow="01" title="Overview" className="border-t-0">
          <p className="max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
            {project.overview}
          </p>
        </Section>

        <Section eyebrow="02" title="Business Challenge">
          <p className="max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
            {project.challenge}
          </p>
        </Section>

        <Section eyebrow="03" title="Strategy">
          <BulletList items={project.strategy} />
        </Section>

        <Section eyebrow="04" title="Execution">
          <BulletList items={project.execution} />
        </Section>

        <Section eyebrow="05" title="Technology Used">
          <TechStack items={project.technology} />
        </Section>

        <Section eyebrow="06" title="Results">
          <BulletList items={project.results} />
        </Section>

        <Section eyebrow="07" title="Metrics">
          <MetricsGrid project={project} />
        </Section>

        <Section eyebrow="08" title="Timeline">
          <Timeline project={project} />
        </Section>

        <Section eyebrow="09" title="Key Learnings">
          <BulletList items={project.learnings} tone="muted" />
        </Section>

        <Section eyebrow="10" title="More Like This">
          <RelatedProjects items={related} />
        </Section>
      </div>
    </PageShell>
  );
}
