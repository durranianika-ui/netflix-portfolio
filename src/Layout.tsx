import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiDownload, FiLinkedin, FiMessageCircle } from "react-icons/fi";
import { usePersona } from "@/context/PersonaContext";
import { navigationItems } from "@/data/rows";
import { contact } from "@/data/contact";
import { asset } from "@/lib/asset";
import "./Layout.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { persona, personaId } = usePersona();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll and handle Escape while the drawer is open.
  useEffect(() => {
    if (!open) {
      document.body.classList.remove("is-locked");
      return;
    }
    document.body.classList.add("is-locked");
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const homeHref = `/profile/${personaId}`;

  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
        <Link to={homeHref} className="nav__brand" aria-label="Anika Mehendiratta — home">
          ANIKA
        </Link>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {navigationItems.map((item) => {
              const to = item.to === "/profile" ? homeHref : item.to;
              return (
                <li key={item.to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `nav__link ${isActive ? "is-active" : ""}`
                    }
                    end={item.to === "/profile"}
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav__actions">
          <span className="nav__persona" title="Viewing as">
            {persona.name}
          </span>
          <Link to="/browse" className="nav__switch">
            Switch
          </Link>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <FiMenu aria-hidden="true" />
            <span className="visually-hidden">Open menu</span>
          </button>
        </div>
      </header>

      {open && (
        <>
          <div
            className="drawer__scrim"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-nav"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="drawer__head">
              <span className="drawer__title">Browse</span>
              <button
                ref={closeRef}
                type="button"
                className="drawer__close"
                onClick={() => setOpen(false)}
              >
                <FiX aria-hidden="true" />
                <span className="visually-hidden">Close menu</span>
              </button>
            </div>

            <nav aria-label="Mobile">
              <ul className="drawer__links">
                {navigationItems.map((item) => {
                  const to = item.to === "/profile" ? homeHref : item.to;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={to}
                        className={({ isActive }) =>
                          `drawer__link ${isActive ? "is-active" : ""}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="drawer__foot">
              <a className="btn btn--accent" href={asset(contact.resumeUrl)} download>
                <FiDownload aria-hidden="true" /> Resume
              </a>
              <a
                className="btn btn--outline"
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
              <Link className="btn btn--ghost" to="/ask-anika">
                <FiMessageCircle aria-hidden="true" /> Ask Anika
              </Link>
              <Link className="drawer__switch" to="/browse">
                Switch profile
              </Link>
            </div>
          </aside>
        </>
      )}

      <main id="main" className="layout__main">
        {children}
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div>
            <span className="footer__brand">ANIKA</span>
            <p className="footer__line">
              Growth, Revenue &amp; Commercial Marketing · OTA Distribution · CRM &amp; AI
              Marketing Operations
            </p>
            <p className="footer__muted">
              {contact.location} · Open to relocation: {contact.relocation}
            </p>
          </div>
          <ul className="footer__contact">
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
            </li>
            <li>
              <a href={contact.linkedinUrl} target="_blank" rel="noreferrer">
                {contact.linkedin}
              </a>
            </li>
          </ul>
        </div>
        <p className="footer__legal">
          © {new Date().getFullYear()} Anika Mehendiratta. Content sourced from CV.
        </p>
      </footer>
    </div>
  );
}
