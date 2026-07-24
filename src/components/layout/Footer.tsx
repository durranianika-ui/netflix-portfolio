import Link from "next/link";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { navLinks } from "@/data/rows";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-2 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <span className="display text-2xl tracking-[0.18em] text-accent">ANIKA</span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">
              {profile.headline.join(" · ")}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/40">
              <MapPin className="size-4" /> {profile.location}
            </p>
            <p className="mt-1 text-xs text-white/30">
              Open to relocation: {profile.relocation}
            </p>
          </div>

          <div>
            <h3 className="text-[11px] tracking-[0.24em] text-white/35 uppercase">Browse</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] tracking-[0.24em] text-white/35 uppercase">Contact</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Mail className="size-4" /> {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Phone className="size-4" /> {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Linkedin className="size-4" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Netflix-inspired interface. Content sourced from CV.</p>
        </div>
      </div>
    </footer>
  );
}
