"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { navLinks } from "@/data/rows";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass-strong py-3" : "bg-gradient-to-b from-black/80 to-transparent py-5",
        )}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center gap-8 px-5 sm:px-8">
          <Link href="/browse" className="shrink-0" aria-label="Home">
            <span className="display text-xl tracking-[0.18em] text-accent sm:text-2xl">
              ANIKA
            </span>
          </Link>

          <ul className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/browse" && pathname.startsWith(link.href));
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative text-[13px] transition-colors duration-200",
                      active ? "text-bone" : "text-white/55 hover:text-white",
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1.5 left-0 h-px w-full bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-3">
            <a
              href={asset(profile.resumePath)}
              download
              className="hidden items-center gap-2 rounded-sm border border-white/20 px-3.5 py-1.5 text-[11px] tracking-[0.16em] text-white/75 uppercase transition-colors hover:border-white/50 hover:text-white sm:inline-flex"
            >
              <Download className="size-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-9 items-center justify-center rounded-sm text-white/80 transition-colors hover:text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-strong fixed inset-0 z-40 flex flex-col items-center justify-center gap-1 lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.045, duration: 0.5 }}
              >
                <Link
                  href={link.href}
                  className="display block px-6 py-3 text-3xl text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <a
              href={asset(profile.resumePath)}
              download
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-xs tracking-[0.16em] text-white uppercase"
            >
              <Download className="size-4" /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
