import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { HeroBanner } from "@/components/hero/HeroBanner";
import { BrowseRows } from "@/components/rows/BrowseRows";

export const metadata: Metadata = {
  title: "Browse",
  description:
    "Growth, revenue and commercial marketing work across hospitality, holiday homes, real estate and travel.",
};

export default function BrowsePage() {
  return (
    <PageShell>
      <HeroBanner />
      <BrowseRows />
    </PageShell>
  );
}
