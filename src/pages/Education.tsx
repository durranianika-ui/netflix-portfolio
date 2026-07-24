import { useContent } from "@/hooks/useContent";
import { getEducation, getLanguages } from "@/services/contentService";
import { education as fallbackEdu, languages as fallbackLangs, additionalInformation } from "@/data/education";
import { PageHeader, FallbackNote } from "@/components/PageHeader";
import "./Pages.css";

export default function Education() {
  const edu = useContent(getEducation, fallbackEdu);
  const langs = useContent(getLanguages, fallbackLangs);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Background"
        title="Education & Languages"
        lede="Academic background, languages and relocation status."
      />
      <FallbackNote usingFallback={edu.usingFallback} error={edu.error} />

      <section className="section">
        <h2 className="section__title">Education</h2>
        <ul className="grid grid--tight">
          {edu.data.map((e) => (
            <li key={e.degree} className="grid__item card-surface pad">
              <h3 className="grid__title grid__title--sm">{e.degree}</h3>
              <p className="grid__meta">{e.institution}</p>
              <p className="grid__detail">
                {e.location} · {e.period}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section__title">Languages</h2>
        <ul className="lang-list">
          {langs.data.map((l) => (
            <li key={l.name} className="lang card-surface">
              <span className="lang__name">{l.name}</span>
              <span className="lang__level">{l.level}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section__title">Additional Information</h2>
        <ul className="chip-list chip-list--lg">
          {additionalInformation.map((a) => (
            <li key={a} className="tag">
              {a}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
