import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Megaphone, Code2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { getRelevantExperiences } from "@/data/affiliations";
import { issueHiveThumbnail } from "@/data/projectDetails";
import { assetPath, responsiveAssetSrcSet } from "@/lib/assetPath";

const AboutSection = () => {
  const [showAllExperiences, setShowAllExperiences] = useState(false);

  const workAreas = [
    {
      title: "Digital Marketing",
      description: "My primary focus: SEO, content strategy, PPC, social media, analytics, and creative campaigns that connect audience needs with measurable growth.",
      icon: Megaphone,
      href: "/digital-marketing",
    },
    {
      title: "Advocacy & Community",
      description: "Youth leadership and civic engagement across climate action and justice, digital rights, internet governance, sustainability, and community initiatives.",
      icon: Users,
      href: "/advocacy-community",
    },
    {
      title: "Projects & Builds",
      description: "Building practical projects — useful features, thoughtful integrations, and delivery from idea to launch.",
      icon: Code2,
      href: "/tech-projects",
    },
  ];

  const experiments = getRelevantExperiences();

  const projects: Array<{
    id: number;
    type: string;
    title: string;
    description: string;
    image: string;
    srcSet?: string;
    href: string;
  }> = [
    {
      id: 2,
      type: "Community",
      title: "Climate Literacy & Environmental Awareness Project ",
      description: "Facilitated a four-day climate education program for Grade 9–10 students in Helambu, connecting local environmental challenges with climate change and climate justice.",
      image: assetPath("civic-tech.webp"),
      srcSet: responsiveAssetSrcSet("civic-tech.webp", 3062),
      href: "/climate-literacy-all-in-fellowship",
    },
    {
      id: 3,
      type: "Tech",
      title: "Pulse AI : AI-Powered Content Engine for Script & Video Generation",
      description: "An AI-powered content engine that turns online information into scripts, content ideas, and videos.",
      image: assetPath("2nd-new.webp"),
      srcSet: responsiveAssetSrcSet("2nd-new.webp", 5000),
      href: "/pulse-ai",
    },
    {
      id: 1,
      type: "Tech",
      title: "Issue Hive : Connecting Students with Campus Issue Resolution",
      description: "A student-first platform for submitting, supporting, and tracking campus issues transparently.",
      image: issueHiveThumbnail,
      href: "/issue-hive-awarded-3rd-prize-at-kist-fair-2082",
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-24 pt-24 pb-12 px-8 md:px-12 bg-card font-rajdhani"
      role="region"
      aria-label="About section"
    >
      <div className="max-w-[84rem] mx-auto space-y-24">

        {/* — What I Work On — */}
        <div>
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e9e1d6] to-transparent mb-8" />
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="font-rajdhani text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.05] tracking-tight text-[#3a3a3a]">
                What I Work On
              </h2>
              <p className="text-[0.88rem] text-[#6f655a] leading-[1.75] max-w-[36ch] md:text-right">
                Digital marketing, community and advocacy work, and building things.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {workAreas.map((area, index) => {
              const Icon = area.icon;
              const isAccent = index === 0;

              return (
                <motion.div
                  key={area.title}
                  className={`group/card border min-h-[320px] p-10 flex flex-col justify-between transition-colors duration-300 ${
                    isAccent
                      ? "bg-[#7A3A30] border-[#7A3A30]"
                      : "bg-card border-[#e4dbcf] hover:border-[#7A3A30]/40"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <Icon
                        size={20}
                        className={isAccent ? "text-[#FFF5F0]/75" : "text-[#3a3a3a]/70"}
                        strokeWidth={1.75}
                      />
                      <span className={`font-mono text-[0.72rem] tabular-nums select-none ${isAccent ? "text-[#FFF5F0]/80" : "text-[#6f655a]"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className={`text-[1.2rem] font-bold tracking-tight leading-snug ${isAccent ? "text-[#FFF5F0]" : "text-[#3a3a3a]"}`}>
                      {area.title}
                    </h3>
                    <p className={`text-[0.86rem] leading-[1.72] ${isAccent ? "text-[#F4D8CF]" : "text-[#6f655a]"}`}>
                      {area.description}
                    </p>
                  </div>

                  <Link
                    to={area.href}
                    aria-label={`Explore ${area.title}`}
                    className={`group mt-6 inline-flex select-none items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                      isAccent ? "text-[#FFF5F0]/70 hover:text-[#FFF5F0] hover:underline underline-offset-4 decoration-[#FFF5F0]/40" : "text-[#6f655a] hover:text-[#7A3A30] hover:underline underline-offset-4 decoration-[#7A3A30]/40"
                    }`}
                  >
                    Explore
                    <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* — Relevant Experience — */}
        <div>
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e9e1d6] to-transparent mb-8" />
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="font-rajdhani text-[clamp(1.8rem,3vw,2.6rem)] font-bold tracking-tight text-[#3a3a3a]">
                Relevant Experience
              </h2>
              <p className="text-[0.88rem] text-[#6f655a] leading-[1.72] max-w-[36ch] md:text-right">
                Roles across marketing execution, community leadership, and civic-tech programs.
              </p>
            </div>
          </motion.div>

          <div className="space-y-2">
            {experiments.slice(0, showAllExperiences ? experiments.length : 3).map((item, index) => {
              const isDark = index === 0;
              return (
                <motion.div
                  key={item.title}
                  className={`group/exp flex flex-col md:flex-row md:items-center md:justify-between gap-3 ${
                    isDark
                      ? "bg-[#3a3a3a] px-8 py-8"
                      : "border border-[#e4dbcf] px-6 py-5"
                  }`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-5">
                    <span className="shrink-0 font-mono text-[0.62rem] tabular-nums text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={`font-bold tracking-tight ${isDark ? "text-[1.15rem] text-white" : "text-[1.08rem] text-[#3a3a3a]"}`}>{item.title}</h3>
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`transition-colors duration-200 underline-offset-4 hover:underline focus-visible:underline ${
                            isDark
                              ? "text-[1rem] text-[#c8bfb5] hover:text-white"
                              : "text-[0.94rem] text-[#6f655a] hover:text-[#7A3A30]"
                          }`}
                        >
                          {item.company}
                        </a>
                      ) : (
                        <span className={`block ${isDark ? "text-[1rem] text-[#c8bfb5]" : "text-[0.94rem] text-[#6f655a]"}`}>
                          {item.company}
                        </span>
                      )}
                      {item.suffix && (
                        <span className={`ml-2 ${isDark ? "text-[0.88rem] text-[#c8bfb5]" : "text-[0.84rem] text-[#6f655a]"}`}>{item.suffix}</span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 whitespace-nowrap">
                    <span className={`font-semibold ${isDark ? "text-[1rem] text-white" : "text-[0.94rem] text-[#3a3a3a]"}`}>{item.dateRange}</span>
                    <span className={`ml-1.5 ${isDark ? "text-[0.88rem] text-[#c8bfb5]" : "text-[0.84rem] text-[#6f655a]"}`}>· {item.duration}</span>
                  </div>
                </motion.div>
              );
            })}

            {!showAllExperiences && experiments.length > 3 && (
              <motion.div
                className="flex justify-center pt-4"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.25 }}
                viewport={{ once: true }}
              >
                <button
                  onClick={() => setShowAllExperiences(true)}
                  className="group inline-flex select-none items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#6b6259] transition-colors hover:text-[#7A3A30]"
                >
                  View More
                  <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* — Selected Projects — */}
        <div id="projects">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e9e1d6] to-transparent mb-8" />
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="font-rajdhani text-[clamp(1.8rem,3.2vw,2.8rem)] font-bold tracking-tight text-[#3a3a3a] leading-tight">
                Things I've Made
              </h2>
              <p className="text-[0.88rem] text-[#6f655a] leading-[1.72] max-w-[36ch] md:text-right">
                Community programs, platform concepts, and a campus tool that won an award.
              </p>
            </div>
          </motion.div>

          <div className="space-y-0">
            {projects.map((project, index) => {
              const isReverse = index % 2 === 1;

              return (
                <div key={project.id}>
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e9e1d6] to-transparent" />
                <motion.article
                  className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center py-10"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  viewport={{ once: true }}
                >
                  <div className={isReverse ? "order-2 lg:order-1" : "order-2 lg:order-2"}>
                    <p className="inline-flex w-fit select-none bg-[#2d2a28] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#f5f1eb]">
                      {project.type}
                    </p>

                    <h3 className="mt-2.5 font-rajdhani text-[1.5rem] md:text-[1.85rem] font-bold tracking-tight leading-snug text-[#3a3a3a] max-w-xl">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="mt-3 max-w-xl text-[0.9rem] leading-[1.7] text-[#6f655a]">
                        {project.description}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Link
                        to={project.href}
                        aria-label={`Explore ${project.title}`}
                        className="group inline-flex select-none items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#3a3a3a] transition-colors hover:text-[#7A3A30]"
                      >
                        <span className="relative after:absolute after:left-0 after:-bottom-px after:h-px after:w-0 after:bg-[#7A3A30] after:transition-all after:duration-200 group-hover:after:w-full">
                          Explore 
                        </span>
                        <ArrowUpRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>

                    </div>
                  </div>

                  <div className={`overflow-hidden ${isReverse ? "order-1 lg:order-2" : "order-1 lg:order-1"}`}>
                    <Link to={project.href} aria-label={project.title} className="block w-full max-w-[34rem] overflow-hidden">
                      {project.image ? (
                        <img
                          srcSet={project.srcSet}
                          src={project.image}
                          alt={`${project.title} project thumbnail`}
                          loading="lazy"
                          decoding="async"
                          width={544}
                          height={340}
                          sizes="(max-width: 640px) calc(100vw - 4rem), (min-width: 1024px) calc((100vw - 9.5rem) / 2), 544px"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      ) : (
                        <div className="flex aspect-[16/10] w-full items-end bg-[linear-gradient(135deg,#f0e8de_0%,#e0d0be_100%)] p-6 text-xl font-bold text-[#3a3a3a]">
                          {project.title}
                        </div>
                      )}
                    </Link>
                  </div>
                </motion.article>
                {index === projects.length - 1 && (
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e9e1d6] to-transparent" />
                )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
