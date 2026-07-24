import { FiMail, FiPhone, FiLinkedin, FiMapPin, FiGlobe, FiDownload } from "react-icons/fi";
import { useContent } from "@/hooks/useContent";
import { getContact } from "@/services/contentService";
import { contact as fallback } from "@/data/contact";
import { professionalSummary } from "@/data/profile";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import { asset } from "@/lib/asset";
import { profileBanner } from "@/data/profile";
import "./Pages.css";

export default function Contact() {
  const { data, usingFallback, error } = useContent(getContact, fallback);

  const channels = [
    { icon: FiMail, label: "Email", value: data.email, href: `mailto:${data.email}` },
    { icon: FiPhone, label: "Phone", value: data.phone, href: `tel:${data.phoneHref}` },
    {
      icon: FiLinkedin,
      label: "LinkedIn",
      value: data.linkedin,
      href: data.linkedinUrl,
    },
    { icon: FiMapPin, label: "Based in", value: data.location },
    { icon: FiGlobe, label: "Open to relocation", value: data.relocation },
  ];

  return (
    <div className="page">
      <PageHeader
        eyebrow="Availability"
        title="Contact Anika"
        lede="Open to opportunities in the UAE and Europe."
      />
      <FallbackNote usingFallback={usingFallback} error={error} />

      <div className="contact">
        <div className="contact__aside">
          <img
            className="contact__portrait card-surface"
            src={asset(profileBanner.portrait)}
            alt={data.name}
          />
          <h2 className="contact__name">{data.name}</h2>
          <p className="contact__role">
            Growth, Revenue &amp; Commercial Marketing · OTA Distribution · CRM &amp; AI
            Marketing Operations
          </p>
        </div>

        <div>
          <ul className="contact__channels">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="channel card-surface">
                <span className="channel__icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="channel__body">
                  <span className="channel__label">{label}</span>
                  {href ? (
                    <a
                      className="channel__value"
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="channel__value">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <section className="section card-surface pad">
            <h2 className="section__title">Availability</h2>
            <p className="prose">Open to opportunities in the UAE and Europe.</p>
            <p className="prose prose--muted">
              Currently based in {data.location}. Open to relocation: {data.relocation}.
            </p>
            <div className="contact__actions">
              <a className="btn btn--accent" href={`mailto:${data.email}`}>
                <FiMail aria-hidden="true" /> Email Anika
              </a>
              <a className="btn btn--outline" href={asset(data.resumeUrl)} download>
                <FiDownload aria-hidden="true" /> Download Resume
              </a>
              <a
                className="btn btn--ghost"
                href={data.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </section>

          <section className="section card-surface pad">
            <h2 className="section__title">Professional Summary</h2>
            <p className="prose">{professionalSummary}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
