import { getDateDisplay, type DateConfig } from "@/lib/dateRange";

interface ExperienceConfig {
  order: number;
  title: string;
  company: string;
  link?: string;
  dateConfig: DateConfig;
  suffix?: string;
}

export interface RelevantExperience {
  title: string;
  company: string;
  suffix?: string;
  dateRange: string;
  duration: string;
  link?: string;
}

const experiences: ExperienceConfig[] = [
  {
    order: 1,
    title: "Digital Marketer",
    company: "Ctrl Bits",
    link: "https://www.ctrlbits.com/",
    dateConfig: {
      start: "2025-06",
    },
  },
  {
    order: 2,
    title: "Board Member",
    company: "Rotaract Club of Kirtipur",
    link: "https://www.instagram.com/rotaract_kirtipur/",
    dateConfig: {
      start: "2025-06",
    },
  },
  {
    order: 3,
    title: "Marketing, Communication & Outreach Associate",
    company: "Paramendo Nepal",
    link: "https://paramendonepal.com/",
    dateConfig: {
      start: "2026-12",
    },
  },
  {
    order: 4,
    title: "Business Operations Intern",
    company: "Paramendo Nepal",
    link: "https://paramendonepal.com/",
    dateConfig: {
      start: "2026-08",
      end: "2026-10",
    },
  },
  {
    order: 5,
    title: "Fellow",
    company: "ALL In Foundation (AIF)",
    link: "https://allinfoundation.org.np/#top",
    dateConfig: {
      start: "2026-02",
      end: "2026-08",
    },
  },
  {
    order: 6,
    title: "Sustainability Mentee",
    company: "Sustainability Solutions",
    link: "https://sustainability.com.np/",
    dateConfig: {
      start: "2025-08",
      end: "2025-12",
    },
  },
];

const toRelevantExperience = (experience: ExperienceConfig): RelevantExperience => {
  const dateDisplay = getDateDisplay(experience.dateConfig);

  return {
    title: experience.title,
    company: experience.company,
    suffix: experience.suffix,
    dateRange: dateDisplay.dateRange,
    duration: dateDisplay.duration ?? "",
    link: experience.link,
  };
};

export const getRelevantExperiences = (): RelevantExperience[] => {
  return [...experiences]
    .sort((left, right) => left.order - right.order)
    .map(toRelevantExperience);
};