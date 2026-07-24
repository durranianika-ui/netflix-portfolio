"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProject, getRelated } from "@/data/projects";

/**
 * The Netflix "title preview" modal — opens from any poster,
 * with a link through to the full project detail page.
 */
export function TitleModal({
  slug,
  onOpenChange,
}: {
  slug: string | null;
  onOpenChange: (open: boolean) => void;
}) {
  const project = slug ? getProject(slug) : undefined;
  const related = slug ? getRelated(slug) : [];

  return (
    <Dialog open={Boolean(project)} onOpenChange={onOpenChange}>
      <DialogContent>
        {project && (
          <>
            <div
              className="vignette relative flex h-56 items-end p-6 sm:h-72 sm:p-8"
              style={{
                background: `linear-gradient(145deg, ${project.palette[0]}, ${project.palette[1]})`,
              }}
            >
              <div className="relative z-10">
                <Badge variant="accent">{project.category}</Badge>
                <DialogTitle className="display mt-3 text-3xl text-white sm:text-5xl">
                  {project.title}
                </DialogTitle>
                <p className="mt-2 max-w-xl text-sm text-white/70">{project.tagline}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-white/45">
                <span className="text-white/70">{project.year}</span>
                <span aria-hidden>·</span>
                <span>{project.company}</span>
                <span aria-hidden>·</span>
                <span>{project.runtime}</span>
                <Badge variant="outline">{project.maturityRating}</Badge>
              </div>

              <div className="mt-6 grid gap-8 md:grid-cols-[1.6fr_1fr]">
                <div>
                  <p className="text-sm leading-relaxed text-white/70">{project.overview}</p>

                  <h3 className="mt-7 text-[11px] tracking-[0.24em] text-white/35 uppercase">
                    Results
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.results.slice(0, 4).map((r) => (
                      <li key={r} className="flex gap-3 text-sm text-white/65">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-[11px] tracking-[0.24em] text-white/35 uppercase">
                      Key Metrics
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {project.metrics.map((m) => (
                        <li key={m.label}>
                          <p className="text-[11px] text-white/40">{m.label}</p>
                          <p className="text-sm text-white/85">
                            {m.value ?? (
                              <>
                                <span className="text-white/40 line-through">{m.from}</span>
                                <ArrowRight className="mx-1.5 inline size-3 text-accent" />
                                {m.to}
                              </>
                            )}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[11px] tracking-[0.24em] text-white/35 uppercase">
                      Technology
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technology.slice(0, 8).map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild variant="primary">
                  <Link href={`/projects/${project.slug}`}>
                    <Play className="size-4 fill-current" /> View full case
                  </Link>
                </Button>
                {related[0] && (
                  <Button asChild variant="outline">
                    <Link href={`/projects/${related[0].slug}`}>
                      More like this <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
