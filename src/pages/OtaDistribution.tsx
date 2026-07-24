import CaseStudyList from "./CaseStudyList";
import { toolGroups } from "@/data/tools";

export default function OtaDistribution() {
  const ota = toolGroups.find((g) => g.id === "ota-distribution");
  const pms = toolGroups.find((g) => g.id === "pm-pms");

  return (
    <CaseStudyList
      eyebrow="OTA & Revenue"
      title="OTA Distribution"
      lede="OTA distribution for 80+ holiday homes across major OTAs and global B2B wholesale networks, holding rate parity, availability and listing quality."
      filter={[
        "occupancy-optimisation",
        "direct-booking-revenue-growth",
        "ota-corporate-distribution",
      ]}
      intro={
        <section className="section">
          <h2 className="section__title">Channels &amp; Platforms</h2>
          <ul className="chip-list chip-list--lg">
            {ota?.tools.map((t) => (
              <li key={t.name} className="tag">
                {t.name}
              </li>
            ))}
          </ul>
          <h3 className="subhead">Corporate distribution</h3>
          <ul className="chip-list chip-list--lg">
            {["SilverDoor", "AltoVita"].map((t) => (
              <li key={t} className="tag tag--accent">
                {t}
              </li>
            ))}
          </ul>
          <h3 className="subhead">Property &amp; revenue management</h3>
          <ul className="chip-list chip-list--lg">
            {pms?.tools.map((t) => (
              <li key={t.name} className="tag">
                {t.name}
              </li>
            ))}
          </ul>
        </section>
      }
    />
  );
}
