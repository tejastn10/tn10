import Link from "next/link";
import type { FC } from "react";

import { Headline, Reveal } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { Logo } from "@/components/icons/Logo";
import { DATA } from "@/data/resume";

const SOCIALS = [
	{ label: "GitHub", href: DATA.showcase.GitHub.url },
	{ label: "LinkedIn", href: DATA.contact.social.LinkedIn.url },
	{ label: "X", href: DATA.contact.social.X.url },
	{ label: "RSS", href: "/blog/rss.xml" },
];

const SITEMAP = [
	{ label: "Work", href: "/work" },
	{ label: "Projects", href: "/projects" },
	{ label: "Blog", href: "/blog" },
	{ label: "Workbench", href: DATA.workbench.site },
	{ label: DATA.rivetron.name, href: DATA.rivetron.site },
];

// ? The contact band closes every page: inverted ground, one big line, the address, then the brand
const SiteFooter: FC = () => (
	<footer id="contact" className="inv bg-background text-foreground">
		<div className="page pt-[clamp(4rem,10vw,8rem)]">
			<div className="kicker label">
				<span>What's next</span>
				<span>Bangalore · IST</span>
			</div>

			<Headline
				text="Say *hello.*"
				className="mt-[clamp(1rem,3vw,2.75rem)] text-[clamp(4.5rem,15vw,13rem)]"
			/>

			<div className="mt-[clamp(2.25rem,5vw,4.5rem)] grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
				<Reveal>
					<p className="max-w-[46ch] text-muted-foreground">
						Hiring for backend or platform work, building a dev tool, or just want to argue about
						Postgres? My inbox is open.
					</p>
					<a
						href={`mailto:${DATA.contact.email}`}
						className="group mt-3 mb-6 inline-flex items-center gap-3 font-display text-[clamp(1.5rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.045em] [overflow-wrap:anywhere]"
					>
						{DATA.contact.email}
						<span className="circle follow size-[1.1em]! text-[0.5em]!">
							<Arrow />
						</span>
					</a>
					<ul className="flex flex-wrap gap-2">
						{SOCIALS.map((social) => (
							<li key={social.label}>
								<a
									href={social.href}
									target={social.href.startsWith("http") ? "_blank" : undefined}
									rel="noopener noreferrer"
									className="chip"
								>
									{social.label}
									<Arrow className="size-3 opacity-60" />
								</a>
							</li>
						))}
					</ul>
				</Reveal>

				<Reveal delay={0.1}>
					<a href="#top" aria-label="Back to top" className="circle lg">
						<Arrow direction="up" />
					</a>
				</Reveal>
			</div>

			<div className="mt-[clamp(3.5rem,8vw,6rem)] flex flex-wrap items-end justify-between gap-6 border-t border-border py-8">
				<Link href="/" className="group flex items-center gap-3" aria-label="tn10, home">
					<Logo
						className="size-10 transition-transform duration-500 ease-out-expo group-hover:-rotate-6"
						rounded
					/>
					<span className="font-display text-[2.5rem] leading-none font-extrabold tracking-[-0.11em]">
						{DATA.logoName}
					</span>
				</Link>
				<nav
					aria-label="Footer"
					className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
				>
					{SITEMAP.map((item) => (
						<Link
							key={item.label}
							href={item.href}
							className="transition-colors hover:text-foreground"
						>
							{item.label}
						</Link>
					))}
				</nav>
				<p className="label">
					© {new Date().getFullYear()} {DATA.name}
				</p>
			</div>
		</div>
	</footer>
);

export { SiteFooter };
