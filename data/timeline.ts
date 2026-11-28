import type { TimelineEntry } from "@/types";

/**
 * One combined timeline, newest first. Add entries here; the layout never needs to change.
 * Education entries stay separate because they are separate schools/programs.
 */
export const timeline: TimelineEntry[] = [
  {
    id: "bsit-ncst",
    type: "education",
    title: "BS Information Technology",
    organization: "National College of Science and Technology",
    period: "2023–Present",
  },
  {
    id: "intern-eaap",
    type: "experience",
    title: "Intern",
    organization: "E-sport Academy of Asia Pacific",
    period: "April 2021–May 2021",
    description: "Assisted in developing a promotional video for an NFT game.",
  },
  {
    id: "tvl-css-unida",
    type: "education",
    title: "TVL – Computer System Servicing",
    organization: "Unida Christian Colleges",
    period: "2021–2023",
  },
  {
    id: "tvl-ccs-geanhs",
    type: "education",
    title: "TVL – Computer Center Servicing",
    organization: "General Emilio Aguinaldo National High School",
    period: "2020–2021",
  },

  {
    id: "hello-world",
    type: "milestone",
    title: "“Hello World!”",
    period: "2019",
    description: "Wrote my first line of code.",
  },
];
