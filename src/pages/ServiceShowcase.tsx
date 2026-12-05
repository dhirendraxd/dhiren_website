import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BarChart3, Briefcase, Globe2, LineChart, Megaphone, Search, Share2, Users } from "lucide-react";
import { Navigate, useParams, useNavigate } from "react-router-dom";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import { getRelevantExperiences } from "@/data/affiliations";
import { projectDetails } from "@/data/projectDetails";
import digitalMarketingAnalyticsIcon from "@/assets/digital-marketing-icons/analytics.webp";
import digitalMarketingBriefcaseIcon from "@/assets/digital-marketing-icons/briefcase.webp";
import digitalMarketingClimateChangeIcon from "@/assets/digital-marketing-icons/climate-change.webp";
import digitalMarketingCommunityIcon from "@/assets/digital-marketing-icons/community.webp";
import digitalMarketingContentCreationIcon from "@/assets/digital-marketing-icons/content-creation.webp";
import digitalMarketingDigitalRightsIcon from "@/assets/digital-marketing-icons/digital-rights.webp";
import digitalMarketingGraphicDesignIcon from "@/assets/digital-marketing-icons/graphic-design.webp";
import digitalMarketingPodcastingIcon from "@/assets/digital-marketing-icons/podcasting.webp";
import digitalMarketingPpcIcon from "@/assets/digital-marketing-icons/ppc.webp";
import digitalMarketingCivicTechIcon from "@/assets/digital-marketing-icons/civic-tech.webp";
import digitalMarketingGovernanceAndDemocracyIcon from "@/assets/digital-marketing-icons/governance-and-democracy.webp";
import digitalMarketingSeoIcon from "@/assets/digital-marketing-icons/seo-search-symbol.webp";
import digitalMarketingSocialMediaIcon from "@/assets/digital-marketing-icons/social-media-marketing.webp";
import digitalMarketingSocialEntrepreneurshipIcon from "@/assets/digital-marketing-icons/social-entrepreneurship.webp";
import digitalMarketingCommunicationIcon from "@/assets/digital-marketing-icons/communication.webp";
import techProjectCivicTechIcon from "@/assets/tech-projects/civic-tech.webp";
import techProjectHackathonIcon from "@/assets/tech-projects/hackathon.webp";
import techProjectEdTechIcon from "@/assets/tech-projects/ed-tech.webp";
import techProjectOthersIcon from "@/assets/tech-projects/others.webp";
import techProjectClimateTechIcon from "@/assets/tech-projects/climate-tech.webp";

type ServiceSlug = "digital-marketing" | "advocacy-community" | "tech-projects";

type ServiceShowcaseProps = {
  forcedSlug?: ServiceSlug;
};

type ShowcaseMetric = {
  label: string;
  value: string;
};

type ShowcaseCard = {
  title: string;
  description: string;
  image?: string;
  date: string;
  href?: string;
  category: string;
  external?: boolean;
};

type ShowcasePageConfig = {
  badge: string;
  heroTitle: string;
  heroSummary: string;
  skillHighlights?: string[];
  featured?: ShowcaseCard[];
  statsLabel: string;
  statsTitle: string;
  statsSummary: string;
  statsImage: string;
  stats: ShowcaseMetric[];
  filters?: string[];
  projects?: ShowcaseCard[];
};

const createAbstractIllustration = (
  title: string,
  subtitle: string,
  palette: { bgStart: string; bgEnd: string; accentA: string; accentB: string; text: string },
) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${palette.bgStart}" />
      <stop offset="100%" stop-color="${palette.bgEnd}" />
    </linearGradient>
    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${palette.accentA}" stop-opacity="0.8" />
      <stop offset="100%" stop-color="${palette.accentB}" stop-opacity="0.85" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <circle cx="150" cy="110" r="120" fill="${palette.accentA}" fill-opacity="0.25" />
  <circle cx="1060" cy="520" r="170" fill="${palette.accentB}" fill-opacity="0.2" />
  <path d="M0,440 C220,360 420,510 650,440 C860,375 980,310 1200,355 L1200,630 L0,630 Z" fill="url(#wave)" />
  <path d="M0,305 C210,235 400,350 620,290 C830,235 980,160 1200,205" stroke="${palette.accentA}" stroke-opacity="0.45" stroke-width="8" fill="none" />
  <path d="M0,360 C180,300 370,390 590,345 C830,295 1000,235 1200,275" stroke="${palette.accentB}" stroke-opacity="0.5" stroke-width="6" fill="none" />
  <text x="74" y="510" font-family="Rajdhani, Arial, sans-serif" font-size="56" font-weight="700" fill="${palette.text}">${title}</text>
  <text x="74" y="558" font-family="Rajdhani, Arial, sans-serif" font-size="26" font-weight="600" fill="${palette.text}" fill-opacity="0.9">${subtitle}</text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const selectedProjectIllustrations = {
  climateLiteracy: createAbstractIllustration(
    "Climate Literacy",
    "Climate education for young people",
    {
      bgStart: "#d1fae5",
      bgEnd: "#99f6e4",
      accentA: "#0f766e",
      accentB: "#134e4a",
      text: "#042f2e",
    },
  ),
};

import { assetPath } from '@/lib/assetPath';

const imageAssets = {
  mitraSmart: assetPath('reference-image.webp'),
  eduConnect: assetPath('civic-tech.webp'),
  volunteerPlatform: assetPath('2nd-new.webp'),
};

const digitalMarketingIcons = {
  analytics: digitalMarketingAnalyticsIcon,
  briefcase: digitalMarketingBriefcaseIcon,
  contentCreation: digitalMarketingContentCreationIcon,
  graphicDesign: digitalMarketingGraphicDesignIcon,
  podcasting: digitalMarketingPodcastingIcon,
  ppc: digitalMarketingPpcIcon,
  seo: digitalMarketingSeoIcon,
  socialMedia: digitalMarketingSocialMediaIcon,
};

const digitalMarketingSkillCards = [
  {
    title: "Search Engine Optimization (SEO)",
    subtitle: "Organic Search",
    icon: digitalMarketingIcons.seo,
  },
  {
    title: "Pay-Per-Click (PPC) & SEM",
    subtitle: "Paid Search",
    icon: digitalMarketingIcons.ppc,
  },
  {
    title: "Social Media Marketing",
    subtitle: "Audience Growth",
    icon: digitalMarketingIcons.socialMedia,
  },
  {
    title: "Analytics",
    subtitle: "Analytics and Monitoring",
    icon: digitalMarketingIcons.analytics,
  },
  {
    title: "Graphic Design",
    subtitle: "Visual Identity",
    icon: digitalMarketingIcons.graphicDesign,
  },
  {
    title: "Content Creation & Strategy",
    subtitle: "Content Studio",
    icon: digitalMarketingIcons.contentCreation,
  },
] as const;

const digitalMarketingSkillCardIcons = digitalMarketingSkillCards.reduce(
  (accumulator, card) => {
    accumulator[card.title] = card.icon;
    return accumulator;
  },
  {} as Record<(typeof digitalMarketingSkillCards)[number]["title"], string>,
);

const techProjects = projectDetails.filter((project) => project.serviceSlug === "tech-projects");

const serviceShowcases: Record<ServiceSlug, ShowcasePageConfig> = {
  "digital-marketing": {
    badge: "",
    heroTitle: "Crafting Campaigns, Building Measurable Growth",
    heroSummary:
      "Digital marketing work across SEO, PPC, social media, content, design, and analytics, including optimization across 15+ websites and organic search performance across 8–9 websites.",
    skillHighlights: [
      "Search Engine Optimization (SEO)",
      "Pay-Per-Click (PPC) & SEM",
      "Social Media Marketing",
      "Email Marketing & Automation",
      "Graphic Design",
      "Content Creation & Strategy",
    ],
    featured: [
      {
        title: "CtrlBits Organic Growth Sprint",
        description: "SEO-led blog strategy and technical optimization to lift discoverability for product and service pages.",
        date: "Jan 2026",
        href: "https://www.ctrlbits.com/",
        category: "SEO & Technical Optimization",
        external: true,
      },
      {
        title: "AIF Awareness Content Series",
        description: "Story-driven social content that improved campaign clarity for fellowship and community initiatives.",
        date: "Feb 2026",
        href: "/projects/climate-literacy-all-in-fellowship",
        category: "Content Storytelling",
      },
      {
        title: "AWS Event Promotion Funnel",
        description: "Community event promotion framework combining outreach posts, sign-up tracking, and follow-up loops.",
        date: "Mar 2025",
        category: "Campaign Strategy",
      },
      {
        title: "NetMission Advocacy Media Plan",
        description: "Content calendar and publishing cadence designed to increase participation around digital rights topics.",
        date: "Dec 2025",
        href: "/projects/digital-rights-awareness-series",
        category: "Content Planning",
      },
    ],
    statsLabel: "Skills",
    statsTitle: "Digital Marketing Skills",
    statsSummary: "",
    statsImage: imageAssets.mitraSmart,
    stats: [
      { label: "15+", value: "Websites Optimized" },
      { label: "~5,000", value: "Monthly Organic Clicks Across 8–9 Websites" },
    ],
    filters: ["Digital Marketing"],
    projects: [
      {
        title: "CtrlBits : Digital Marketing",
        description: "Led integrated digital marketing at CtrlBits covering SEO, SMM, SEM, and PPC, including on-page optimization, social media execution, ad campaign tuning, and performance tracking.",
        date: "16 Jan 2026",
        href: "https://www.ctrlbits.com/",
        category: "Digital Marketing",
        external: true,
      },
    ],
  },
  "advocacy-community": {
    badge: "",
    heroTitle: "Community Programs with Real-World Social Impact",
    heroSummary:
      "This space highlights youth advocacy and community initiatives across climate change and climate justice, digital rights and internet governance, sustainability, civic engagement, and youth leadership. Communication training, facilitation, and collaboration help make complex issues accessible and turn participation into practical community action.",
    skillHighlights: [
      "Climate Change / Sustainability",
      "Digital Rights Advocacy",
      "Governance and Democracy",
      "Social Entrepreneurship",
      "Communication",
      "Podcasting",
    ],
    featured: [
      {
        title: "ALL In Foundation Fellowship",
        description: "Community-centered fellowship work focused on social impact and collaborative learning initiatives.",
        date: "Feb 2026",
        href: "/projects/climate-literacy-all-in-fellowship",
        category: "Community",
      },
      {
        title: "NetMission Digital Rights Track",
        description: "Advocacy projects and learning cohorts around internet governance and rights-based participation.",
        date: "Dec 2025",
        href: "/projects/digital-rights-awareness-series",
        category: "Advocacy",
      },
      {
        title: "Rotaract Youth Programs",
        description: "Service and leadership activities designed to support youth participation in civic projects.",
        date: "Jun 2025",
        href: "/projects/youth-civic-program-rollout",
        category: "Leadership",
      },
      {
        title: "Sustainability Mentorship",
        description: "Structured mentorship for sustainable business model experimentation.",
        date: "Aug 2025",
        href: "/projects/sustainable-idea-mentoring",
        category: "Sustainability",
      },
    ],
    statsLabel: "Statistics",
    statsTitle: "Areas I Work in and Care About",
    statsSummary: "A focus on climate and sustainability, digital rights and governance, social entrepreneurship, communication, and youth civic engagement.",
    statsImage: imageAssets.mitraSmart,
    stats: [],
    filters: ["Advocacy", "Community", "Leadership", "Sustainability"],
    projects: [
      {
        title: "Digital Rights Awareness Series",
        description: "Local-first content sessions to simplify digital rights and internet governance topics.",
        date: "19 Jan 2026",
        href: "/projects/digital-rights-awareness-series",
        category: "Advocacy",
      },
      {
        title: "Climate Literacy & Environmental Awareness Project",
        description: "Four-day participatory climate education for Grade 9–10 students in Helambu, Sindhupalchowk.",
        image: selectedProjectIllustrations.climateLiteracy,
        date: "2026",
        href: "/projects/climate-literacy-all-in-fellowship",
        category: "Climate Education",
      },
      {
        title: "Youth Civic Program Rollout",
        description: "Support operations for youth-focused events and volunteering programs.",
        date: "28 Jul 2025",
        href: "/projects/youth-civic-program-rollout",
        category: "Leadership",
      },
      {
        title: "Sustainable Idea Mentoring",
        description: "Mentorship project around design thinking and practical sustainability models.",
        date: "03 Nov 2025",
        href: "/projects/sustainable-idea-mentoring",
        category: "Sustainability",
      },
      {
        title: "Community Dialogue Forum",
        description: "Cross-group dialogue format connecting volunteers, fellows, and civic contributors.",
        date: "09 Aug 2025",
        href: "/projects/community-dialogue-forum",
        category: "Community",
      },
      {
        title: "Volunteer Coordination Hub",
        description: "Community volunteer pipeline planning for local outreach and recurring events.",
        image: imageAssets.volunteerPlatform,
        date: "10 Oct 2024",
        href: "/projects/volunteer-coordination-hub",
        category: "Leadership",
      },
      {
        title: "Policy Literacy Mini-Sessions",
        description: "Short-format sessions translating policy language into practical action points.",
        image: imageAssets.mitraSmart,
        date: "11 Feb 2026",
        href: "/projects/policy-literacy-mini-sessions",
        category: "Advocacy",
      },
      {
        title: "Local Sustainability Challenge",
        description: "Community challenge model encouraging idea submissions for sustainable living projects.",
        image: imageAssets.eduConnect,
        date: "17 Dec 2025",
        href: "/projects/local-sustainability-challenge",
        category: "Sustainability",
      },
    ],
  },
  "tech-projects": {
    badge: "",
    heroTitle: "Hackathons and Builds",
    heroSummary: "Named projects spanning tourism, equipment sharing, messaging, civic reporting, education, hiring, AI innovation, volunteering, and local marketplaces.",
    skillHighlights: [
      "Tourism & Travel",
      "Civic Tech",
      "Education Technology",
      "SME Tools",
      "Hiring & Assessment",
      "Agriculture & Marketplaces",
    ],
    statsLabel: "Project Counts",
    statsTitle: "Technology Projects in Numbers",
    statsSummary: "",
    statsImage: imageAssets.mitraSmart,
    stats: [
      { label: "Named Projects", value: String(techProjects.length) },
      { label: "Award-Winning Builds", value: String(techProjects.filter((project) => project.recognition).length) },
    ],
  },
};

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className="absolute left-4 top-4 z-40 group inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.24em] text-[#3f3932] transition-colors hover:text-[#7A3A30] sm:left-8 sm:top-8"
    >
      <span aria-hidden className="flex leading-none transition-transform duration-300 group-hover:-translate-x-1">&larr;</span>
      <span className="border-b border-transparent leading-none transition-colors group-hover:border-[#7A3A30]">Back</span>
    </button>
  );
};

const isServiceSlug = (value: string): value is ServiceSlug => value in serviceShowcases;
const defaultServiceSlug: ServiceSlug = "digital-marketing";

type ExperienceStep = {
  company?: string;
  title: string;
  description: string;
  dateLabel?: string;
  icon: typeof Search;
};

type ExperienceSection = {
  badge: string;
  titleLineOne: string;
  titleLineTwo: string;
  summary: string;
  steps: ExperienceStep[];
};

const techProjectExperienceSteps: ExperienceStep[] = techProjects.map((project) => ({
  title: project.title,
  description: project.summary,
  dateLabel: project.event ?? project.date ?? "Hackathon project",
  icon: Search,
}));

const serviceExperienceSections: Record<ServiceSlug, ExperienceSection> = {
  "digital-marketing": {
    badge: "WORK EXPERIENCE",
    titleLineOne: "Work experience",
    titleLineTwo: "that powers digital growth",
    summary:
      "Experience across digital marketing, Rotaract community work, creative communication, and student club engagement.",
    steps: [
      {
        company: "CtrlBits",
        title: "Digital Marketer",
        description: "Plans and executes digital marketing strategies across SEO, SMM, and SEM, combining keyword research, on-page optimization, campaign management, and graphic design to strengthen brand visibility and engagement.",
        dateLabel: "Jan 2026 - Present",
        icon: Search,
      },
      {
        company: "Paramendo Nepal",
        title: "Marketing, Communication & Outreach Associate",
        description: "Handles marketing, communications, and outreach for Paramendo Nepal, creating social media content and growing the brand's LinkedIn reach and engagement.",
        dateLabel: "Dec 2026 - Present",
        icon: Briefcase,
      },
      {
        company: "Rotaract Club of Kirtipur",
        title: "Graphic Designer & Communications",
        description: "Designs engaging social media creatives, plans and publishes content, and manages the club's channels to strengthen engagement with its activities and community initiatives.",
        dateLabel: "Jun 2025 - Present",
        icon: Megaphone,
      },
      {
        company: "Lovelace Talk",
        title: "Content & Growth Strategist",
        description: "Developed content and audience-growth strategies for conversations on technology, innovation, and community.",
        dateLabel: "Feb 2026 - Aug 2026",
        icon: Share2,
      },
      {
        company: "BIM Club at KIST College",
        title: "Creative Design and Communication",
        description: "Contributes creative design and communications for club activities and student engagement.",
        icon: Share2,
      },
      {
        company: "NetMission",
        title: "Social Media Manager",
        description: "I managed posts, visual updates, and timing so campaign activity stayed active and aligned.",
        dateLabel: "Dec 2025 - Present",
        icon: Share2,
      },
      {
        company: "Rotaract Club",
        title: "Community Outreach Lead",
        description: "I supported campaign storytelling and participation planning to help community initiatives reach the right audience.",
        dateLabel: "2025 - 2026",
        icon: Megaphone,
      },
      {
        company: "KIST Fair",
        title: "Event Campaign Contributor",
        description: "I contributed to event visibility, promotion planning, and campaign design support for outreach and engagement.",
        dateLabel: "2025 - 2026",
        icon: BarChart3,
      },
      {
        company: "Cross-Project Work",
        title: "Reporting Analyst",
        description: "I read performance data from work across these projects and turned it into practical next steps for the next round.",
        dateLabel: "2025 - 2026",
        icon: LineChart,
      },
      {
        company: "Client and Team Work",
        title: "Campaign Coordinator",
        description: "I worked with clients and teams across these workplaces to translate goals into campaigns, assets, and measurable progress.",
        dateLabel: "2025 - 2026",
        icon: Users,
      },
    ],
  },
  "advocacy-community": {
    badge: "WORK EXPERIENCE",
    titleLineOne: "Work experience",
    titleLineTwo: "with community impact",
    summary:
      "Hands-on work across youth fellowship, community volunteering, sustainability, digital rights, and civic leadership.",
    steps: [
      {
        company: "ALL In Foundation",
        title: "Fellow",
        description: "Participating in a youth fellowship focused on climate literacy, social impact, and community-centered action.",
        dateLabel: "Feb 2026 - Aug 2026",
        icon: Users,
      },
      {
        company: "Rotaract Club of Kirtipur",
        title: "Board Member",
        description: "Serving as Professional Development Chair and Interact Coordinator, supporting leadership learning and Interact-focused activities for the club.",
        dateLabel: "Jun 2025 - Present",
        icon: Megaphone,
      },
      {
        company: "Technical Community Leadership",
        title: "BIM Club and AWS Cloud Club Nepal",
        description: "Leading BIM Club facilitation and learning activities while representing AWS Cloud Club Nepal through cloud education, campus events, and peer-to-peer technical community engagement.",
        dateLabel: "2025 - Present",
        icon: Share2,
      },
      {
        company: "Community Volunteering",
        title: "Volunteer Coordinator and Contributor",
        description: "Contributing across volunteer activities, event support, youth mobilization, outreach, and community coordination.",
        dateLabel: "2024 - Present",
        icon: Share2,
      },
      {
        company: "Lovelace Talk",
        title: "Co Host",
        description: "Co-hosting community conversations on technology, innovation, and youth participation.",
        dateLabel: "Feb 2026 - Aug 2026",
        icon: Megaphone,
      },
      {
        company: "NetMission Academy",
        title: "Ambassador",
        description: "Representing NetMission through internet-governance, digital-rights, and youth engagement activities.",
        icon: Globe2,
      },
      {
        company: "Sustainability Solutions",
        title: "Sustainability Mentee",
        description: "Mentoring participation focused on sustainability, ESG, leadership development, and social-impact learning.",
        dateLabel: "Aug 2025 - Dec 2025",
        icon: Users,
      },
    ],
  },
  "tech-projects": {
    badge: "HACKATHON PROJECTS",
    titleLineOne: "Projects built",
    titleLineTwo: "through hackathons and student innovation",
    summary: `${techProjects.length} named builds spanning tourism, resource sharing, messaging, civic reporting, education, hiring, volunteering, and local marketplaces.`,
    steps: techProjectExperienceSteps,
  },
};

const normalizeCompanyName = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
const getExperienceKey = (company: string, title: string) =>
  `${normalizeCompanyName(company)}:${normalizeCompanyName(title)}`;

const ServiceShowcase = ({ forcedSlug }: ServiceShowcaseProps) => {
  const { slug } = useParams<{ slug: string }>();
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);

  const routeSlug = forcedSlug ?? slug;
  const resolvedSlug = !routeSlug ? defaultServiceSlug : isServiceSlug(routeSlug) ? routeSlug : null;
  const experienceSection = serviceExperienceSections[resolvedSlug];
  const visibleWorkItems = experienceSection.steps.slice(
    0,
    resolvedSlug === "tech-projects" ? 5 : resolvedSlug === "advocacy-community" ? 7 : 5,
  );
  const activeProject = visibleWorkItems[activeWorkIndex] ?? visibleWorkItems[0];
  const relevantExperienceLookup = new Map(
    getRelevantExperiences().map((experience) => [
      getExperienceKey(experience.company, experience.title),
      experience,
    ]),
  );
  const activeExperience = relevantExperienceLookup.get(
    getExperienceKey(activeProject.company ?? activeProject.title, activeProject.title),
  );
  const activeProjectDateLabel = activeExperience
    ? activeExperience.dateRange
    : activeProject.dateLabel ?? "2025 - 2026";
  useEffect(() => {
    setActiveWorkIndex(0);
  }, [resolvedSlug]);

  if (!resolvedSlug) {
    return <Navigate to="/digital-marketing" replace />;
  }

  const showcase = serviceShowcases[resolvedSlug];
  const pageTitle = `${showcase.heroTitle} | Dhirendra Singh Dhami`;
  const pageDescription = showcase.heroSummary;
  const advocacyCommunityIconMap = {
    "Civic Tech": digitalMarketingCivicTechIcon,
    "Governance and Democracy": digitalMarketingGovernanceAndDemocracyIcon,
    Volunteering: digitalMarketingSocialEntrepreneurshipIcon,
    "Climate Change": digitalMarketingClimateChangeIcon,
    "Climate Change / Sustainability": digitalMarketingClimateChangeIcon,
    Communication: digitalMarketingCommunicationIcon,
    Podcasting: digitalMarketingPodcastingIcon,
    "Lovelace Talk Episodes": digitalMarketingPodcastingIcon,
    "Climate Education Workshop": digitalMarketingClimateChangeIcon,
    "Digital Rights Advocacy": digitalMarketingDigitalRightsIcon,
    "Social Entrepreneurship": digitalMarketingSocialEntrepreneurshipIcon,
    "Youth Leadership & Mobilization": digitalMarketingCommunityIcon,
    "Volunteer Coordination": digitalMarketingSocialEntrepreneurshipIcon,
    "Partnership & Stakeholder Engagement": digitalMarketingCommunityIcon,
    "Sustainability Initiative Planning": digitalMarketingClimateChangeIcon,
  } as const;
  const techProjectIconMap = {
    "Civic Tech": techProjectCivicTechIcon,
    "Education Tech": techProjectEdTechIcon,
    "Climate Tech": techProjectClimateTechIcon,
    "Hackathon Projects": techProjectHackathonIcon,
    "Communication Tech": techProjectHackathonIcon,
    "GovTech": techProjectCivicTechIcon,
    "HR Tech": techProjectOthersIcon,
    "AI Project": techProjectHackathonIcon,
    "Web Platform": techProjectOthersIcon,
  } as const;
  const partnerItems = (
    resolvedSlug === "digital-marketing"
      ? digitalMarketingSkillCards.map((card) => ({
          ...card,
          icon: digitalMarketingSkillCardIcons[card.title],
        }))
      : resolvedSlug === "advocacy-community"
        ? [
            ...showcase.stats.map((stat, index) => ({
              title: stat.label,
              subtitle: stat.value,
              icon: advocacyCommunityIconMap[stat.label as keyof typeof advocacyCommunityIconMap] ?? digitalMarketingIcons.analytics,
            })),
            ...(showcase.skillHighlights ?? []).map((skill, index) => ({
              title: skill,
              subtitle: "Focus Area",
              icon: advocacyCommunityIconMap[skill as keyof typeof advocacyCommunityIconMap] ?? digitalMarketingIcons.analytics,
            })),
          ]
      : [
          { title: "Civic Tech", subtitle: String(techProjects.filter((project) => project.category === "Civic Tech").length), icon: techProjectCivicTechIcon },
          { title: "Education Tech", subtitle: String(techProjects.filter((project) => project.category === "Education Tech").length), icon: techProjectEdTechIcon },
          { title: "Climate Tech", subtitle: String(projectDetails.filter((project) => project.category === "Climate Education").length), icon: techProjectClimateTechIcon },
          { title: "Hackathon Projects", subtitle: String(techProjects.length), icon: techProjectHackathonIcon },
        ]
  );
  const visiblePartnerItems = resolvedSlug === "tech-projects" ? partnerItems : partnerItems.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#f5f1eb] text-[#3a3a3a]">
      <Seo
        title={pageTitle}
        description={pageDescription}
        canonicalPath={`/${resolvedSlug}`}
        image={showcase.statsImage}
        imageAlt={`${showcase.statsTitle} visual summary`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: pageTitle,
            description: pageDescription,
            url: `https://dhirendrasinghdhami.com.np/${resolvedSlug}`,
            primaryImageOfPage: showcase.statsImage,
            inLanguage: "en",
            isPartOf: {
              "@type": "WebSite",
              name: "Dhirendra Singh Dhami Portfolio",
              url: "https://dhirendrasinghdhami.com.np/",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://dhirendrasinghdhami.com.np/" },
              { "@type": "ListItem", position: 2, name: showcase.heroTitle, item: `https://dhirendrasinghdhami.com.np/${resolvedSlug}` },
            ],
          },
        ]}
      />
      <ScrollProgressBar />

      <motion.main
        className="font-rajdhani"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <section className="relative mx-auto min-h-[108svh] max-w-[74rem] px-5 pb-10 pt-18 sm:px-8 sm:pb-12 sm:pt-24 md:px-12 md:pt-28 lg:px-10 lg:pt-32">
          <BackButton />
          <div className="mb-14 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#7A3A30]" aria-hidden="true" />
                <p className="text-[0.65rem] uppercase tracking-[0.34em] text-[#7A3A30] sm:text-[0.68rem] sm:tracking-[0.38em]">{experienceSection.badge}</p>
              </div>
              <h1 className="mt-6 text-[2rem] font-normal leading-[1.05] tracking-[-0.03em] text-[#3a3a3a] sm:text-[2.95rem] lg:text-[3.35rem]">
                <span className="block font-semibold">{experienceSection.titleLineOne}</span>
                <span className="block text-[0.9em] text-[#6f655a] font-light">
                  {experienceSection.titleLineTwo}
                </span>
              </h1>
            </div>
            <div className="lg:border-l lg:border-[#ddd3c7] lg:pl-8 lg:pb-1">
              <p className="max-w-[22rem] text-[0.84rem] leading-[1.7] text-[#6f655a] sm:text-[0.92rem]">
                {experienceSection.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(24rem,0.92fr)] lg:items-start lg:justify-center">
            <div className="space-y-0">
              {visibleWorkItems.map((project, index) => {
                const isActive = index === activeWorkIndex;
                const rowClass = `group block min-h-[4.65rem] text-left transition-all duration-200 ${
                  isActive
                    ? "bg-[#7A3A30] px-6 py-[1.125rem]"
                    : "border-b border-[#ddd3c7] px-6 py-[1.125rem] hover:bg-[#ede8e1]"
                }`;
                const rowContent = (
                  <span className="flex items-start gap-3.5">
                    <span className="mt-0.5 text-[#3a3a3a]">
                      {project.company === "CtrlBits" ? (
                        <Briefcase
                          className={`h-3 w-3 transition-colors sm:h-[0.85rem] sm:w-[0.85rem] ${
                            isActive ? "text-[#ffffff]" : "text-[#8d8378]"
                          }`}
                          strokeWidth={1.8}
                        />
                      ) : (() => {
                          const WorkIcon = project.icon;
                          return (
                            <WorkIcon
                              className={`h-3 w-3 transition-colors sm:h-[0.85rem] sm:w-[0.85rem] ${
                                isActive ? "text-[#ffffff]" : "text-[#8d8378]"
                              }`}
                              strokeWidth={1.8}
                            />
                          );
                        })()}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-semibold leading-tight ${
                          index === 0
                            ? "text-[1.02rem] sm:text-[1.14rem]"
                            : index === 1
                              ? "text-[0.99rem] sm:text-[1.09rem]"
                              : index === 2
                                ? "text-[0.96rem] sm:text-[1.06rem]"
                                : "text-[0.94rem] sm:text-[1.02rem]"
                        } ${
                          isActive ? "text-[#ffffff]" : "text-[#3a3a3a]"
                        }`}
                      >
                        {project.company ?? project.title}
                      </span>
                      <span
                        className={`mt-1 block h-[2.4rem] max-w-[29rem] overflow-hidden text-[0.76rem] leading-[1.55] sm:h-[2.75rem] sm:text-[0.88rem] ${
                          isActive ? "text-[#ffffff]/85" : "text-[#92877b]"
                        }`}
                        style={{
                          display: "-webkit-box",
                          WebkitBoxOrient: "vertical",
                          WebkitLineClamp: 2,
                          overflow: "hidden",
                        }}
                      >
                        {project.description}
                      </span>
                    </span>
                  </span>
                );

                return (
                  <div
                    key={project.title}
                    className="relative grid min-h-[6.5rem] grid-cols-[2.7rem_minmax(0,1fr)] gap-x-[1.35rem]"
                  >
                    {index < visibleWorkItems.length - 1 && (
                      <span aria-hidden="true" className="absolute left-[1.35rem] top-0 bottom-0 w-px bg-[#ded6cb]" />
                    )}

                    <div className="relative flex justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveWorkIndex(index)}
                        className={`relative z-10 mt-4 flex h-[2.2rem] w-[2.2rem] items-center justify-center rounded-full text-[0.68rem] font-semibold transition-all duration-300 ease-out sm:h-[2.35rem] sm:w-[2.35rem] sm:text-[0.74rem] ${
                          isActive
                            ? "bg-[#120e0b] text-[#f5f1eb] scale-110"
                            : "border border-[#d8cfc3] bg-[#f5f1eb] text-[#7b7066] hover:border-[#7A3A30] hover:text-[#7A3A30]"
                        }`}
                        aria-label={`Show work item ${index + 1}`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveWorkIndex(index)}
                      onFocus={() => setActiveWorkIndex(index)}
                      className={`${rowClass} h-full`}
                    >
                      {rowContent}
                    </button>
                  </div>
                );
              })}
            </div>

            {activeProject && (
              <aside className="pt-0">
                <div className="relative flex min-h-[17.5rem] flex-col overflow-hidden border border-[#dfd6ca] bg-white p-6 shadow-[0_16px_42px_rgba(35,29,24,0.06)] sm:h-[19rem] sm:p-10 lg:h-[20rem] lg:p-11">
                  <span className="absolute right-6 top-6 max-w-[9.5rem] text-right text-[0.66rem] font-semibold uppercase tracking-[0.18em] leading-[1.15] text-[#7A3A30] sm:right-10 sm:top-10 sm:max-w-[11rem] sm:text-[0.74rem] sm:tracking-[0.2em] lg:right-11 lg:top-11">
                    <span className="block whitespace-nowrap">
                      {activeExperience?.dateRange ?? activeProjectDateLabel.split(" · ")[0]}
                    </span>
                  </span>
                  <div className="flex flex-1 flex-col">
                  <div className="text-[3.4rem] font-normal leading-none text-[#3a3a3a]/10 sm:text-[5rem]">
                    {String(activeWorkIndex + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-6 flex flex-1 flex-col sm:mt-8">
                    <div className="flex items-start gap-4 pr-20 sm:pr-28">
                      <h2 className="flex items-start gap-2.5 text-[1.05rem] font-semibold leading-tight text-[#3a3a3a] sm:text-[1.45rem]">
                        {activeProject.company === "CtrlBits" ? (
                          <Briefcase className="h-3.5 w-3.5" strokeWidth={1.7} />
                        ) : (
                          (() => {
                            const ActiveIcon = activeProject.icon;
                            return <ActiveIcon className="h-3.5 w-3.5" strokeWidth={1.7} />;
                          })()
                        )}
                        <span>
                          <span className="block text-[0.95em] font-semibold leading-tight text-[#3a3a3a]">
                            {activeProject.title}
                          </span>
                          {activeProject.company === "ALL In Foundation" && (
                            <span className="mt-1 block text-[0.68em] font-normal leading-snug text-[#8a7f74]">
                              All In Solution Fellowship 2026
                            </span>
                          )}
                          {activeProject.company === "NetMission Academy" && (
                            <span className="mt-1 block text-[0.68em] font-normal leading-snug text-[#8a7f74]">
                              NetMission Ambassador 25/26
                            </span>
                          )}
                        </span>
                      </h2>
                    </div>
                    <p
                      className="mt-4 max-w-[21rem] text-[0.8rem] leading-[1.58] text-[#5f574d] sm:text-[0.94rem]"
                      style={{
                        display: "-webkit-box",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: 2,
                        overflow: "hidden",
                      }}
                    >
                      {activeProject.description}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-4 sm:pt-5">
                      {visibleWorkItems.map((item, index) => (
                        <span
                          key={`${item.title}-progress`}
                          className={`h-0.5 w-8 shrink-0 ${index === activeWorkIndex ? "bg-[#3a3a3a]" : "bg-[#d8cfc3]"}`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </section>

        <section className="bg-[#f5f1eb] px-5 pb-8 pt-0 text-[#3a3a3a] sm:px-8 sm:pb-10 sm:pt-0 md:px-12">
          <div className="mx-auto max-w-[74rem]">
            <div className="mx-auto max-w-[38rem] text-center">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#7A3A30]">{showcase.statsLabel}</p>
              <h2 className="mt-4 font-rajdhani text-[2.25rem] font-normal leading-tight sm:text-[3rem] lg:text-[3.4rem]">
                {showcase.statsTitle.split(" ").slice(0, 1).join(" ")}{" "}
                <span className="font-semibold text-[#7A3A30]">{showcase.statsTitle.split(" ")[1]}</span>{" "}
                <span>{showcase.statsTitle.split(" ").slice(2).join(" ")}</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[34rem] text-[0.92rem] leading-relaxed text-[#6f655a] sm:text-[1rem]">
                {resolvedSlug === "digital-marketing"
                  ? "A visual summary of the core skills used in my digital marketing work."
                  : showcase.statsSummary || showcase.heroSummary}
              </p>
            </div>

            <div className={`mt-12 grid border-y border-[#dfd6ca] sm:grid-cols-2 lg:mt-14 ${resolvedSlug === "tech-projects" ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {visiblePartnerItems.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className={`flex min-h-[9rem] flex-col items-center justify-center border-[#dfd6ca] px-5 py-7 text-center sm:border-l ${
                    resolvedSlug === "tech-projects"
                      ? "sm:[&:nth-child(2n+1)]:border-l-0 lg:border-l lg:[&:nth-child(4n+1)]:border-l-0"
                      : "sm:[&:nth-child(2n+1)]:border-l-0 lg:[&:nth-child(2n+1)]:border-l lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(n+4)]:border-t"
                  }`}
                >
                  <img src={item.icon} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
                  <p className="mt-4 text-[0.9rem] font-semibold text-[#3a3a3a] sm:text-[0.98rem]">{item.title}</p>
                  <p className="mt-1 text-[0.78rem] text-[#7c7167] sm:text-[0.84rem]">{item.subtitle}</p>
                </div>
              ))}
            </div>

          </div>
        </section>
      </motion.main>
    </div>
  );
};

export default ServiceShowcase;
