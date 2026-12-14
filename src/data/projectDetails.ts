export type ProjectDetail = {
  slug: string;
  title: string;
  serviceSlug: "digital-marketing" | "advocacy-community" | "tech-projects";
  category: string;
  date?: string;
  event?: string;
  recognition?: string;
  summary: string;
  footerTagline: string;
  challenge?: string;
  approach?: string;
  outcomes?: string[];
  tags: string[];
  technologies?: string[];
  image?: string;
  gallery?: string[];
  sourceHref?: string;
};

import { assetPath } from "@/lib/assetPath";

export const issueHiveHeroImage = assetPath("issue-hive.webp");
export const issueHiveThumbnail = assetPath("issue-hive-thumb.webp");

export const projectDetails: ProjectDetail[] = [
  {
    slug: "climate-literacy-all-in-fellowship",
    title: "Climate Literacy & Environmental Awareness Project",
    serviceSlug: "advocacy-community",
    category: "Climate Education",
    date: "2026",
    event: "All In Solution Fellowship 2026",
    summary:
      "Facilitated a four-day participatory climate-education program for Grade 9–10 students in Helambu, Sindhupalchowk, using local environmental challenges to introduce climate change and climate justice.",
    footerTagline: "Climate change is global. The first conversations? Right here at home.",
    tags: ["Climate Education", "Climate Justice", "Youth Engagement"],
  },
  {
    slug: "issue-hive-awarded-3rd-prize-at-kist-fair-2082",
    title: "Issue Hive",
    serviceSlug: "tech-projects",
    category: "Civic Tech",
    date: "2082",
    event: "KIST IT Fair 2082",
    recognition: "3rd Prize",
    summary:
      "College-focused platform for students to submit, support, and track campus issues simply and transparently, with a student-first approach to community moderation.",
    footerTagline: "Because “someone should fix this” works better with a submit button.",
    tags: ["Campus Issues", "Student Platform", "Civic Tech"],
    technologies: ["React", "Firebase", "Tailwind CSS"],
    image: issueHiveHeroImage,
    sourceHref: "https://issue-hive-nine.vercel.app/",
  },
  {
    slug: "pulse-ai",
    title: "Pulse AI",
    serviceSlug: "tech-projects",
    category: "AI Project",
    event: "FutureFront: Powering Digital Innovation through Content & AI",
    summary:
      "Pulse AI is a team-built, AI-powered content engine that turns information found online into scripts, content ideas, and videos. It was developed through FutureFront: Powering Digital Innovation through Content & AI, an initiative by the U.S. Embassy Nepal and Youth Innovation Lab Consult.",
    footerTagline: "The internet has plenty to say. Pulse AI helps make it worth watching.",
    tags: ["Artificial Intelligence", "Content Creation", "Innovation Program"],
    technologies: ["React", "Tailwind CSS", "AI/LLM APIs"],
  },
];

const projectDetailBySlug = new Map(projectDetails.map((project) => [project.slug, project]));
const projectSlugByTitle = new Map(projectDetails.map((project) => [project.title, project.slug]));

const projectSlugAliases: Record<string, string> = {
  "fellowship-community-labs": "climate-literacy-all-in-fellowship",
};

export const getProjectBySlug = (slug: string) =>
  projectDetailBySlug.get(slug) ?? projectDetailBySlug.get(projectSlugAliases[slug]);
export const getProjectSlugByTitle = (title: string) => projectSlugByTitle.get(title);
