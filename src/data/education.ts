import type { EducationItem, Language } from "@/types";

/** Source: final CV — Education, Languages & Additional Information. */
export const education: EducationItem[] = [
  {
    degree: "Bachelor's Degree in Tourism Studies",
    institution: "Indira Gandhi National Open University (IGNOU)",
    location: "New Delhi, India",
    period: "2018 – 2022",
  },
];

export const languages: Language[] = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Native" },
  { name: "Punjabi", level: "Conversational" },
  { name: "Russian", level: "Basic" },
];

export const additionalInformation = [
  "UAE driving licence",
  "Open to relocation: Netherlands / European Union",
];
