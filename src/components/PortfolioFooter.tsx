import { DotLottieReact, setWasmUrl } from "@lottiefiles/dotlottie-react";
import { Link } from "react-router-dom";
import SvglIcon from "@/components/SvglIcon";

type PortfolioFooterProps = {
	tagline: string;
	compactTagline?: boolean;
	linkVariant?: "about" | "project-detail";
};

const catAnimationSrc = "/cat-animation.lottie";
setWasmUrl("/dotlottie-player.wasm");

const socialLinks = [
	{ href: "https://github.com/dhirendraxd", label: "GitHub", glow: "group-hover:drop-shadow-[0_0_4px_rgba(255,255,255,0.32)]" },
	{ href: "https://www.instagram.com/punny_pioneer/", label: "Instagram", glow: "group-hover:drop-shadow-[0_0_4px_rgba(228,64,95,0.32)]" },
	{ href: "https://www.linkedin.com/in/dhirendra-singh-dhami/", label: "LinkedIn", glow: "group-hover:drop-shadow-[0_0_4px_rgba(10,102,194,0.32)]" },
	{ href: "https://www.behance.net/dhirendraxd", label: "Behance", glow: "group-hover:drop-shadow-[0_0_4px_rgba(24,23,23,0.28)]" },
];

const aboutFooterLinkGroups = [
	{
		label: "Projects",
		links: [
			{ label: "Climate Change", to: "/climate-literacy-all-in-fellowship" },
			{ label: "Technology & AI", to: "/tech-projects" },
			{ label: "Design & Marketing", to: "/digital-marketing" },
		],
	},
	{
		label: "Work",
		links: [
			{ label: "Advocacy & Community", to: "/advocacy-community" },
			{ label: "Digital Marketing", to: "/digital-marketing" },
			{ label: "Projects", to: "/projects" },
		],
	},
	{
		label: "Connect",
		links: [{ label: "Contact", to: "/#contact" }],
	},
];

const projectDetailFooterLinkGroups = [
	{
		label: "Links",
		links: [
			{ label: "Home", to: "/" },
			{ label: "About", to: "/about" },
			{ label: "Projects", to: "/projects" },
		],
	},
	{
		label: "Work",
		links: [
			{ label: "Advocacy & Community", to: "/advocacy-community" },
			{ label: "Digital Marketing", to: "/digital-marketing" },
		],
	},
	{
		label: "Connect",
		links: [{ label: "Contact", to: "/#contact" }],
	},
];

type FooterSocialLinksProps = {
	links: typeof socialLinks;
	className: string;
};

const FooterSocialLinks = ({ links, className }: FooterSocialLinksProps) => (
	<nav aria-label="Social links" className={className}>
		{links.map(({ href, label, glow }) => (
			<a
				key={label}
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={label}
				className="group relative inline-flex h-6 w-6 items-center justify-center text-[#f5f1eb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d5a39b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2f2f2f]"
			>
				<SvglIcon
					name={label}
					alt=""
					className={`h-[18px] w-[18px] transition-all duration-200 ${label === "GitHub" ? "brightness-0 invert" : ""} ${glow}`}
					fallback={<span className="text-[10px] font-bold" aria-hidden="true">{label.slice(0, 1)}</span>}
				/>
			</a>
		))}
	</nav>
);

const PortfolioFooter = ({
	tagline,
	compactTagline = false,
	linkVariant = "about",
}: PortfolioFooterProps) => {
	const footerLinkGroups = linkVariant === "project-detail" ? projectDetailFooterLinkGroups : aboutFooterLinkGroups;

	return (
		<footer className="mt-12 w-full select-none font-rajdhani text-[#f5f1eb]" role="contentinfo">
			<div className="mx-auto w-full max-w-[84rem] px-6 sm:px-0 lg:px-12">
				<div className="project-footer-grain bg-[#2f2f2f] px-6 py-8 sm:px-10 sm:py-10">
					<div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
						<div className="lg:row-span-2">
							<div
								data-testid="project-footer-animation"
								className="group relative hidden h-28 w-full max-w-[15rem] select-none overflow-hidden sm:h-40 sm:max-w-[18rem] lg:-translate-x-2 lg:-translate-y-8 lg:block lg:h-48 lg:max-w-[20rem] xl:h-60 xl:max-w-[26rem]"
							>
								<DotLottieReact
									src={catAnimationSrc}
									layout={{ fit: "contain", align: [0.5, 0.25] }}
									renderConfig={{ devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2) }}
									autoplay
									loop
									useFrameInterpolation={false}
									className="block h-auto w-full"
									draggable={false}
									aria-label="Animated project mark"
									aria-describedby="project-cat-tooltip"
									role="img"
									tabIndex={0}
								/>
								<span
									id="project-cat-tooltip"
									role="tooltip"
									className="pointer-events-none absolute bottom-3 left-1/2 z-10 w-max max-w-[calc(100%-1rem)] -translate-x-1/2 translate-y-1 text-center text-[0.85rem] font-semibold tracking-wide text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
								>
									Shhh... she&apos;s sleeping.
								</span>
							</div>
						</div>
						<nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-3">
							{footerLinkGroups.map(({ label, links }) => (
								<div key={label}>
									<h2 className="text-[0.9rem] font-semibold">{label}</h2>
									<div className="mt-4 flex flex-col items-start gap-3">
										{links.map(({ label: linkLabel, to }) => (
											<Link
												key={linkLabel}
												to={to}
												className="text-left text-[0.9rem] text-[#d3cbc2] transition-colors hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#d5a39b]"
											>
												{linkLabel}
											</Link>
										))}
										{label === "Connect" && (
											<a
												href="mailto:dhirendraxd@gmail.com"
												className="text-left text-[0.9rem] text-[#d3cbc2] transition-colors hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#d5a39b]"
											>
												Email
											</a>
										)}
									</div>
								</div>
							))}
						</nav>
					</div>
					<div className={`${compactTagline ? "mt-6" : "mt-8"} flex flex-col gap-4 border-t border-white/15 pt-4 text-[0.95rem] font-medium leading-relaxed text-[#b8afa6] sm:flex-row sm:items-center sm:justify-between sm:text-base`}>
						<span>{tagline}</span>
						<FooterSocialLinks
							links={socialLinks}
							className="relative z-10 flex items-center gap-4"
						/>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default PortfolioFooter;
