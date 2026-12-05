import { ArrowLeft, ArrowUpRight, Code2, Database, ExternalLink, Globe2, Megaphone, Users } from "lucide-react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import type { CSSProperties } from "react";
import { getProjectBySlug } from "@/data/projectDetails";
import SvglIcon from "@/components/SvglIcon";
import Seo from "@/components/Seo";

const socialLinks = [
	{ href: "https://github.com/dhirendraxd", label: "GitHub", color: "text-[#181717]", glow: "group-hover:drop-shadow-[0_0_4px_rgba(24,23,23,0.28)]", underline: "bg-[#181717]" },
	{ href: "https://www.instagram.com/punny_pioneer/", label: "Instagram", color: "text-[#E4405F]", glow: "group-hover:drop-shadow-[0_0_4px_rgba(228,64,95,0.32)]", underline: "bg-[#E4405F]" },
	{ href: "https://www.linkedin.com/in/dhirendra-singh-dhami/", label: "LinkedIn", color: "text-[#0A66C2]", glow: "group-hover:drop-shadow-[0_0_4px_rgba(10,102,194,0.32)]", underline: "bg-[#0A66C2]" },
	{ href: "https://www.behance.net/dhirendraxd", label: "Behance", color: "text-[#1769ff]", glow: "group-hover:drop-shadow-[0_0_4px_rgba(24,23,23,0.28)]", underline: "bg-[#1769ff]" },
];

const technologyIcons = [Code2, Globe2, Database];
const communityIcons = [Users, Megaphone, Globe2];
const svglTechnologyNames: Record<string, string> = {
	React: "React",
	TypeScript: "TypeScript",
	JavaScript: "JavaScript",
	Firebase: "Firebase",
	Vercel: "Vercel",
	Supabase: "Supabase",
	"Node.js": "Node.js",
	Vite: "Vite",
	"Next.js": "Next.js",
	GitHub: "GitHub",
	Analytics: "Google Analytics",
	"Tailwind CSS": "Tailwind CSS",
};
const pixelIndices = Array.from({ length: 32 }, (_, index) => index);
type PixelStyle = CSSProperties & { "--pixel-index": number };

const PixelDissolveOverlay = () => (
	<span className="pointer-events-none absolute inset-0 z-0 grid grid-cols-8 grid-rows-4" aria-hidden="true">
		{pixelIndices.map((index) => (
			<span
				key={index}
				className="send-button-pixel"
				style={{ "--pixel-index": index } as PixelStyle}
			/>
		))}
	</span>
);

const ProjectDetail = () => {
	const { slug } = useParams<{ slug: string }>();
	const project = slug ? getProjectBySlug(slug) : undefined;
	const navigate = useNavigate();

	if (!project) {
		return <Navigate to="/projects" replace />;
	}
	if (slug !== project.slug) {
		return <Navigate to={`/projects/${project.slug}`} replace />;
	}

	const projectUrl = `https://dhirendrasinghdhami.com.np/projects/${project.slug}`;
	const pageTitle = `${project.title} | Project Case Study | Dhirendra Singh Dhami`;
	const projectImage = project.image ? new URL(project.image, "https://dhirendrasinghdhami.com.np").href : undefined;
	const isTechProject = project.serviceSlug === "tech-projects";
	const isCommunityProject = project.serviceSlug === "advocacy-community";
	const titleWords = project.title.split(" ");
	const titleFirstLine = titleWords.slice(0, 4).join(" ");
	const titleSecondLine = titleWords.slice(4).join(" ");
	const detailRows = [
		{ label: "Service", value: project.category },
		...(project.event
			? [{ label: "Event", value: project.event }]
			: project.date
				? [{ label: "Timeline", value: project.date }]
				: []),
		...(project.recognition ? [{ label: "Recognition", value: project.recognition }] : []),
	];

	return (
		<div className="min-h-screen bg-[#f5f1eb] text-[#3a3a3a] font-rajdhani">
			<Seo
				title={pageTitle}
				description={project.summary}
				canonicalPath={projectUrl}
				image={projectImage}
				imageAlt={`${project.title} project`}
				type="article"
				keywords={project.tags}
				schema={[
					{
						"@context": "https://schema.org",
						"@type": "CreativeWork",
						name: project.title,
						description: project.summary,
						url: projectUrl,
						image: projectImage,
						creator: {
							"@type": "Person",
							name: "Dhirendra Singh Dhami",
							url: "https://dhirendrasinghdhami.com.np/",
						},
						about: project.tags,
						inLanguage: "en",
					},
					{
						"@context": "https://schema.org",
						"@type": "BreadcrumbList",
						itemListElement: [
							{ "@type": "ListItem", position: 1, name: "Home", item: "https://dhirendrasinghdhami.com.np/" },
							{ "@type": "ListItem", position: 2, name: "Projects", item: "https://dhirendrasinghdhami.com.np/projects" },
							{ "@type": "ListItem", position: 3, name: project.title, item: projectUrl },
						],
					},
				]}
			/>
			<main className="mx-auto max-w-[84rem] px-6 pb-10 pt-5 sm:px-8 lg:px-12">
				<header className="relative top-4 flex flex-wrap items-center justify-between gap-3">
					<button type="button" onClick={() => navigate(-1)} className="group inline-flex items-center gap-2 border-b border-transparent py-2 text-[0.78rem] font-medium text-[#3f3932] transition-colors hover:border-[#7A3A30] hover:text-[#7A3A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3A30] focus-visible:ring-offset-2">
						<ArrowLeft size={14} />
						Back
					</button>
					<div className="inline-flex items-center gap-2 py-2 text-right text-[0.72rem] text-[#6f655a]">
						<span className="h-2 w-2 bg-[#7A3A30]" aria-hidden="true" />
						Available for New Project
					</div>
				</header>

				<section className="grid gap-12 pb-16 pt-20 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 lg:pt-24">
					<div>
						<div className="mb-6 flex flex-wrap gap-2">
							<span className="bg-[#2d2a28] px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#f5f1eb]">{project.category}</span>
							{project.recognition && (
								<span
									title={project.event ? `${project.recognition} at ${project.event}` : project.recognition}
									aria-label={project.event ? `${project.recognition} at ${project.event}` : project.recognition}
									tabIndex={0}
									className="cursor-help border border-[#3a3a3a] bg-[#3a3a3a] px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#f5f1eb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3A30] focus-visible:ring-offset-2"
								>
									{project.recognition}
								</span>
							)}
						</div>
						<h1 className="max-w-[52rem] break-words text-[clamp(2.4rem,4.5vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#3a3a3a]">
							<span className="block font-semibold">{titleFirstLine}</span>
							{titleSecondLine && (
								<span className="mt-3 block text-[0.78em] font-normal">{titleSecondLine}</span>
							)}
						</h1>
						<p className="mt-8 max-w-[37rem] text-[1rem] leading-[1.6] text-[#6f655a] sm:text-[1.1rem]">{project.summary}</p>
						<div className="mt-8 flex flex-wrap gap-3">
							{project.sourceHref && !isCommunityProject && (
								<a
									href={project.sourceHref}
									target="_blank"
									rel="noopener noreferrer"
									className={isTechProject
										? "group inline-flex items-center gap-2 bg-[#3a3a3a] px-5 py-3 text-[0.8rem] font-medium text-[#f5f1eb] transition-colors hover:bg-[#7A3A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3A30] focus-visible:ring-offset-2"
										: "project-action-button pixel-dissolve-button group relative isolate inline-flex items-center gap-2 overflow-hidden bg-[#3a3a3a] px-5 py-3 text-[0.8rem] font-medium text-[#f5f1eb] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3A30] focus-visible:ring-offset-2"}
								>
									{!isTechProject && <PixelDissolveOverlay />}
									<span className="relative z-10 inline-flex items-center gap-2">
										{isTechProject ? "Live Preview" : "View Organization"} <ArrowUpRight size={14} />
									</span>
								</a>
							)}
							<a href="/#contact" className="project-action-button pixel-dissolve-button group relative isolate inline-flex items-center gap-2 overflow-hidden border border-[#d4cbc0] bg-transparent px-5 py-3 text-[0.8rem] font-medium text-[#3a3a3a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3A30] focus-visible:ring-offset-2">
								<PixelDissolveOverlay />
								<span className="relative z-10 inline-flex items-center gap-2">
									Contact Me <ExternalLink size={13} />
								</span>
							</a>
						</div>
					</div>

					<aside className="flex flex-wrap gap-x-10 gap-y-8 md:flex-nowrap md:flex-col md:items-end md:justify-end md:gap-8 lg:gap-10 lg:pb-1">
						{isTechProject && (
							<div className="flex flex-col gap-3 text-left md:items-end md:text-right">
								<p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[#7A3A30]">{project.technologies ? "Technologies" : "Project Focus"}</p>
								{project.technologies ? (
									<div className="flex items-center gap-3">
										{project.technologies.slice(0, 4).map((tag, index) => {
											const TechnologyIcon = technologyIcons[index] ?? Code2;
											const svglName = svglTechnologyNames[tag];
											return (
													<span
														key={tag}
														aria-label={tag}
														tabIndex={0}
														className="group relative flex h-10 w-10 items-center justify-center border border-[#8d8378]/60 bg-transparent text-[#3a3a3a] transition-[box-shadow,border-color] duration-150 hover:border-[#7A3A30] hover:shadow-[0_0_5px_rgba(122,58,48,0.08)] focus-visible:border-[#7A3A30] focus-visible:outline-none focus-visible:shadow-[0_0_5px_rgba(122,58,48,0.08)]"
													>
													{svglName ? (
														<SvglIcon name={svglName} alt="" className="h-[18px] w-[18px]" fallback={<TechnologyIcon size={18} strokeWidth={1.7} aria-hidden="true" />} />
													) : (
														<TechnologyIcon size={18} strokeWidth={1.7} aria-hidden="true" />
													)}
														<span
															aria-hidden="true"
															className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap bg-[#3a3a3a] px-2 py-1 text-[0.65rem] font-medium text-[#f5f1eb] opacity-0 transition-opacity duration-100 group-hover:opacity-100 group-focus-visible:opacity-100"
														>
															{tag}
														</span>
												</span>
											);
										})}
									</div>
								) : (
									<div className="flex max-w-[16rem] flex-wrap gap-2 md:justify-end">
										{project.tags.slice(0, 4).map((tag) => (
											<span key={tag} className="border border-[#d4cbc0] px-2.5 py-1 text-[0.68rem] text-[#6f655a]">{tag}</span>
										))}
									</div>
								)}
							</div>
						)}
						{isCommunityProject && (
							<div className="flex flex-col gap-3 text-left md:items-end md:text-right">
								<p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[#7c7167]">Focus Areas</p>
								<div className="flex items-center gap-3">
									{project.tags.slice(0, 3).map((tag, index) => {
										const FocusIcon = communityIcons[index] ?? Users;
										const svglName = svglTechnologyNames[tag];
										return (
											<span
												key={tag}
												aria-label={tag}
												tabIndex={0}
												className="group relative flex h-10 w-10 items-center justify-center border border-[#d4cbc0] text-[#7A3A30] transition-[box-shadow,border-color] duration-150 hover:border-[#7A3A30] hover:shadow-[0_0_5px_rgba(122,58,48,0.08)] focus-visible:border-[#7A3A30] focus-visible:outline-none focus-visible:shadow-[0_0_5px_rgba(122,58,48,0.08)]"
											>
												{svglName ? (
													<SvglIcon name={svglName} alt="" className="h-[18px] w-[18px]" fallback={<FocusIcon size={18} strokeWidth={1.7} aria-hidden="true" />} />
												) : (
													<FocusIcon size={18} strokeWidth={1.7} aria-hidden="true" />
												)}
												<span
													aria-hidden="true"
													className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap bg-[#3a3a3a] px-2 py-1 text-[0.65rem] font-medium text-[#f5f1eb] opacity-0 transition-opacity duration-100 group-hover:opacity-100 group-focus-visible:opacity-100"
												>
													{tag}
												</span>
											</span>
										);
									})}
								</div>
							</div>
						)}
						{detailRows.map((row) => (
							<div key={row.label} className="text-left md:text-right">
								<p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[#7c7167]">{row.label}</p>
								<p className="mt-3 max-w-[12rem] text-[1.1rem] font-medium leading-tight text-[#3a3a3a]">{row.value}</p>
							</div>
						))}
					</aside>
				</section>

				<footer className="mt-12 pt-3 pb-1">
					<div className="h-px w-full bg-gradient-to-r from-transparent via-[#8b8377]/40 to-transparent" aria-hidden="true" />
					<div className="mt-2 flex items-center justify-center gap-5">
										{socialLinks.map(({ href, label, color, glow, underline }) => (
											<a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`group relative inline-flex h-6 w-6 items-center justify-center transition-all hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3A30] focus-visible:ring-offset-2 ${color}`}>
												<SvglIcon name={label} alt="" className={`h-[17px] w-[17px] transition-all duration-200 ${glow}`} fallback={<span className="text-[9px] font-bold" aria-hidden="true">{label.slice(0, 1)}</span>} />
												<span className={`absolute -bottom-1 left-0 h-px w-0 ${underline} transition-all duration-200 group-hover:w-full`} aria-hidden="true" />
							</a>
						))}
					</div>
				</footer>
			</main>
		</div>
	);
};

export default ProjectDetail;
