import type { Metadata } from "next";
import { Mail, Phone, Linkedin, MapPin, Download, Globe } from "lucide-react";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Portrait } from "@/components/contact/Portrait";
import { profile, languages } from "@/data/profile";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — based in ${profile.location}, open to opportunities in the UAE and Europe.`,
};

export default function ContactPage() {
  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phoneHref}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: profile.linkedin,
      href: profile.linkedinUrl,
    },
    {
      icon: MapPin,
      label: "Based in",
      value: profile.location,
    },
    {
      icon: Globe,
      label: "Open to relocation",
      value: profile.relocation,
    },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow="Availability"
        title="Let's Talk"
        description="Open to opportunities in the UAE and Europe."
      />

      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[22rem_1fr]">
          <div>
            <Portrait />
            <h2 className="display mt-7 text-3xl text-white">{profile.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              {profile.headline.join(" · ")}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {languages.map((l) => (
                <Badge key={l.name} variant="outline">
                  {l.name} — {l.level}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <div className="grid gap-px overflow-hidden rounded-lg bg-white/8 sm:grid-cols-2">
              {channels.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="glass inline-flex size-11 shrink-0 items-center justify-center rounded-md">
                      <Icon className="size-4.5 text-accent" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] tracking-[0.24em] text-white/35 uppercase">
                        {label}
                      </span>
                      <span className="mt-1 block truncate text-sm text-white/85">
                        {value}
                      </span>
                    </span>
                  </>
                );

                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-4 bg-ink-2 p-6 transition-colors duration-300 hover:bg-ink-3"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-4 bg-ink-2 p-6">
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="glass mt-6 rounded-lg p-8">
              <h3 className="text-sm tracking-[0.2em] text-accent uppercase">Availability</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Open to opportunities in the UAE and Europe.
              </p>
              <p className="mt-2 text-sm text-white/45">
                Currently based in {profile.location}. Open to relocation:{" "}
                {profile.relocation}.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="accent">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-4" /> Email Me
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={asset(profile.resumePath)} download>
                    <Download className="size-4" /> Download Resume
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                    <Linkedin className="size-4" /> LinkedIn
                  </a>
                </Button>
              </div>
            </div>

            <div className="glass mt-6 rounded-lg p-8">
              <h3 className="text-sm tracking-[0.2em] text-accent uppercase">Summary</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{profile.summary}</p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
