import type { Metadata } from "next";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { LogoWall } from "@/components/tools/LogoWall";
import { tools, toolCategories } from "@/data/tools";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "The full working stack — ad platforms, analytics, OTA extranets, CRM, AI automation, design and PMS.",
};

export default function ToolsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Stack"
        title="Tools & Platforms"
        description={`${tools.length} platforms across ${toolCategories.length} categories, taken directly from the CV's technical skills section.`}
      />
      <LogoWall />
    </PageShell>
  );
}
