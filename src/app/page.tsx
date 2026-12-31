import Link from "next/link";
import type { FC } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { SectionHead } from "@/components/ui/SectionHead";
import { PROJECT_SLICE_NUMBER } from "@/constants/values";
import { GitHubContributions } from "@/containers/GithubContributions";
import { Hero } from "@/containers/home/Hero";
import { ShelfTab } from "@/containers/home/ShelfTab";
import { Stamp } from "@/containers/home/Stamp";
import { WorkbenchPatch } from "@/containers/home/WorkbenchPatch";
import { ProjectTile } from "@/containers/ProjectTile";
import { DATA } from "@/data/resume";
import { formatDuration } from "@/utils/date";

const CURRENT_BULLETS = 5;

const NOTES = [
	"Bangalore, India",
	"BangPypers",
	"GitTogether",
	"Go · TypeScript · Python",
	"Postgres & Redis",
];

const WORKBENCH_STATS = [
	{ value: "14", label: "Skill categories" },
	{ value: String(DATA.workbench.agents.length), label: "Agents" },
	{ value: "~120", label: "Review comments distilled" },
];

const Home: FC = () => {
	const featured = DATA.projects
		.filter((project) => project.featured)
		.slice(0, PROJECT_SLICE_NUMBER);
	// The home page shows only the current company; /work keeps the full history
	const current = DATA.work.find((job) => job.end === "Present") ?? DATA.work[0];
	const [currentRole] = current.roles;

	return (
		<>
			<Hero />

			{/* ── 01 About ─────────────────────────────────────────── */}
			<section id="about" className="page scroll-mt-24 py-[clamp(4rem,9vw,8rem)]">
				<SectionHead
					kicker="01 / About"
					aside="Backends"
					title="Backends that *mostly behave.*"
					size="huge"
				/>

				<div className="mt-[clamp(2rem,5vw,3.5rem)] grid items-start gap-[clamp(1.5rem,5vw,4rem)] md:grid-cols-[minmax(0,1fr)_auto]">
					<Reveal>
						<p className="lead max-w-[24em]">
							{DATA.about.content.map((item) =>
								item.isLink ? (
									<a
										key={item.text}
										href={item.url}
										target="_blank"
										rel="noopener noreferrer"
										className="underline decoration-1 underline-offset-[0.18em] decoration-foreground/30 transition-colors hover:decoration-foreground"
									>
										{item.text}
									</a>
								) : (
									<span key={item.text} className="text-muted-foreground">
										{item.text}
									</span>
								)
							)}
						</p>
						<Link href="/work" className="pill ghost mt-8">
							How I got here
							<span className="disc">
								<Arrow />
							</span>
						</Link>
					</Reveal>
					<Reveal delay={0.15} className="justify-self-start md:justify-self-end">
						<Stamp />
					</Reveal>
				</div>

				<Reveal
					delay={0.1}
					className="mt-[clamp(2.5rem,7vw,5.5rem)] flex flex-wrap justify-center gap-2.5"
				>
					{NOTES.map((note) => (
						<span key={note} className="tag">
							{note}
						</span>
					))}
				</Reveal>
			</section>

			{/* ── 02 Selected work ─────────────────────────────────── */}
			<section className="page py-[clamp(4rem,9vw,8rem)]">
				<SectionHead
					kicker="02 / Selected work"
					aside={`${featured.length} of ${DATA.projects.length}`}
					title="Small tools, *sharp edges.*"
				/>

				<div className="mt-[clamp(2rem,5vw,3.5rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
					{featured.map((project, index) => (
						<Reveal key={project.title} delay={(index % 2) * 0.12}>
							<ProjectTile
								title={project.title}
								href={project.links[0]?.href ?? project.href}
								purpose={project.purpose}
								description={project.description}
								technologies={project.technologies}
								tone={index === 1 || index === 2}
							/>
						</Reveal>
					))}
				</div>

				<Reveal className="mt-[clamp(2.5rem,5vw,4rem)] flex justify-center">
					<Link href="/projects" className="pill">
						All projects
						<span className="disc">
							<Arrow />
						</span>
					</Link>
				</Reveal>
			</section>

			{/* ── 03 Now: the current company only (inverted band) ──── */}
			<section className="inv bg-background py-[clamp(4.5rem,10vw,9rem)] text-foreground">
				<div className="page">
					<SectionHead
						kicker="03 / Now"
						aside={`Since ${current.start}`}
						title="What I'm *building now.*"
						size="huge"
					/>

					<Reveal className="mt-[clamp(2rem,5vw,3.5rem)] grid gap-[clamp(1.5rem,4vw,3rem)] border-t border-border pt-[clamp(1.75rem,5vw,3.25rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
						<div>
							<span className="tag gap-2 text-foreground">
								<span aria-hidden="true" className="size-1.5 animate-pulse bg-foreground" />
								Currently
							</span>
							<h3 className="display mt-5 text-[clamp(2.75rem,7vw,5.5rem)]">
								<a
									href={current.href}
									target="_blank"
									rel="noopener noreferrer"
									className="group/co inline-flex items-start gap-3"
								>
									{current.company}
									<Arrow className="mt-[0.18em] size-[0.42em] opacity-50 transition-opacity group-hover/co:opacity-100" />
								</a>
							</h3>
							<p className="mt-4 font-display text-[clamp(1.1rem,2vw,1.5rem)] leading-[1.3] font-medium tracking-[-0.03em]">
								{currentRole.title}
							</p>
							<div className="mt-5 flex flex-wrap gap-2">
								<span className="tag">
									{current.start} — {current.end} · {formatDuration(current.start, current.end)}
								</span>
								<span className="tag">{current.location}</span>
							</div>
						</div>

						<ul className="grid max-w-[66ch] gap-3.5 text-muted-foreground">
							{currentRole.description.slice(0, CURRENT_BULLETS).map((line) => (
								<li key={line} className="grid grid-cols-[1.25rem_minmax(0,1fr)]">
									<span aria-hidden="true" className="bullet" />
									<span>{line}</span>
								</li>
							))}
						</ul>
					</Reveal>

					{/* Education: one quiet row on the same columns as the current role */}
					{DATA.education.map((school) => (
						<Reveal
							key={school.school}
							className="mt-[clamp(2.5rem,6vw,4rem)] grid items-center gap-3 border-t border-border pt-[clamp(1.25rem,3vw,1.75rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-[clamp(1.5rem,4vw,3rem)]"
						>
							<p className="label">Education</p>
							<a
								href={school.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex items-center gap-3.5"
							>
								<Avatar className="size-9 shrink-0 rounded-lg border border-border bg-background">
									<AvatarImage src={school.logoUrl} alt="" className="object-cover" />
									<AvatarFallback className="font-mono text-[0.6rem]">
										{school.school[0]}
									</AvatarFallback>
								</Avatar>
								<span className="min-w-0 flex-1 leading-snug">
									<span className="font-medium text-foreground">{school.degree}</span>
									<span className="block text-sm text-muted-foreground">
										{school.school} · {school.location} · {school.start.split(" ")[1]}–
										{school.end.split(" ")[1]}
									</span>
								</span>
								<Arrow className="size-3.5 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
							</a>
						</Reveal>
					))}

					<Reveal className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-wrap gap-3">
						<Link href="/work" className="pill">
							Full history
							<span className="disc">
								<Arrow />
							</span>
						</Link>
						<a href="/resume.pdf" download="Tejas Nikhar - Resume.pdf" className="pill ghost">
							Résumé PDF
							<span className="disc">
								<Arrow direction="down" />
							</span>
						</a>
					</Reveal>
				</div>
			</section>

			{/* ── 04 Toolkit: a card per shelf, each tool on an icon tile that inks on hover ── */}
			<section className="page py-[clamp(4rem,9vw,8rem)]">
				<SectionHead
					kicker="04 / Toolkit"
					aside={`${DATA.skills.length} shelves`}
					title="What I *reach for.*"
				/>

				{/* Six shelves on an even grid: 3 × 2 on desktop, 2 × 3 on tablets, stacked on phones */}
				<div className="mt-[clamp(2rem,5vw,3.5rem)] grid grid-cols-1 gap-[clamp(0.75rem,1.6vw,1.25rem)] sm:grid-cols-2 lg:grid-cols-3">
					{DATA.skills.map((group, index) => (
						<Reveal
							key={group.label}
							delay={(index % 3) * 0.08}
							className="flex h-full flex-col rounded-card border border-border bg-card p-[clamp(1.25rem,2.6vw,1.75rem)]"
						>
							<div className="flex items-baseline justify-between gap-3 border-b border-border pb-4">
								<h3 className="font-display text-[1.45rem] leading-none font-extrabold tracking-[-0.04em]">
									{group.label}
								</h3>
								<span className="label">{String(group.items.length).padStart(2, "0")} tools</span>
							</div>
							<ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3.5">
								{group.items.map((item) => (
									<li
										key={item.name}
										className="group/tool flex min-w-0 items-center gap-3 text-[0.95rem] font-medium text-foreground/85 transition-colors duration-300 hover:text-foreground"
									>
										<span className="grid size-10 shrink-0 place-items-center rounded-[0.8rem] border border-foreground/15 bg-background text-foreground shadow-[inset_0_-2px_0_hsl(var(--foreground)/0.08)] transition-[background-color,color,border-color,transform] duration-300 ease-out-expo group-hover/tool:-rotate-6 group-hover/tool:border-foreground group-hover/tool:bg-foreground group-hover/tool:text-background [&_svg]:size-[1.3rem]">
											{item.icon}
										</span>
										<span className="min-w-0 leading-snug">{item.name}</span>
									</li>
								))}
							</ul>
						</Reveal>
					))}
				</div>
			</section>

			{/* ── 05 Workbench ─────────────────────────────────────── */}
			<section className="page py-[clamp(4rem,9vw,8rem)]">
				<SectionHead
					kicker="05 / Workbench"
					aside="Open source"
					title="The bench my *agents* work from."
				/>

				<Reveal className="group mt-[clamp(2rem,5vw,3.5rem)] grid items-end gap-[clamp(1.5rem,4vw,3rem)] rounded-card bg-card p-[clamp(1.4rem,4vw,3rem)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
					<div>
						<p className="label">{DATA.workbench.technologies.join(" · ")}</p>
						<h3 className="display mt-3 text-[clamp(2rem,5vw,4rem)]">One bench, every agent.</h3>
						<p className="mt-4 max-w-[44ch] text-muted-foreground">{DATA.workbench.tagline}</p>
						<dl className="my-7 flex flex-wrap gap-x-8 gap-y-4">
							{WORKBENCH_STATS.map((stat) => (
								<div key={stat.label} className="flex flex-col-reverse gap-1.5">
									<dt className="label">{stat.label}</dt>
									<dd className="font-display text-[clamp(2rem,4.4vw,3rem)] leading-none font-extrabold tracking-[-0.075em]">
										{stat.value}
									</dd>
								</div>
							))}
						</dl>
						<div className="flex flex-wrap gap-3">
							<a
								href={DATA.workbench.site}
								target="_blank"
								rel="noopener noreferrer"
								className="pill"
							>
								Visit the bench
								<span className="disc">
									<Arrow />
								</span>
							</a>
							<a
								href={DATA.workbench.href}
								target="_blank"
								rel="noopener noreferrer"
								className="pill ghost"
							>
								Source
								<span className="disc">
									<Arrow />
								</span>
							</a>
						</div>
					</div>
					<WorkbenchPatch agents={DATA.workbench.agents} />
				</Reveal>
			</section>

			{/* ── 06 In the open ───────────────────────────────────── */}
			<section className="page py-[clamp(4rem,9vw,8rem)]">
				<SectionHead kicker="06 / In the open" aside="GitHub" title="Commits, *most days.*" />
				<Reveal className="mt-[clamp(2rem,5vw,3.5rem)]">
					<GitHubContributions />
				</Reveal>
			</section>

			{/* ── Easter egg: the books shelf tab ── */}
			<ShelfTab />
		</>
	);
};

export default Home;
