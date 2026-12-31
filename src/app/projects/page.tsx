import type { JSX } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { PageIntro } from "@/components/ui/PageIntro";
import { PROJECT_SLICE_NUMBER } from "@/constants/values";
import { ProjectTile } from "@/containers/ProjectTile";
import { DATA } from "@/data/resume";
import { OtherSection } from "./other-section";
import { TemplatesSection } from "./templates-section";

export const metadata = {
	title: "Projects",
	description: "CLIs, services and templates, most of them built to fix my own annoyances.",
};

const ProjectsPage = (): JSX.Element => {
	const featuredProjects = DATA.projects.filter((project) => project.featured);
	const otherProjects = DATA.projects.filter((project) => !project.featured && !project.isTemplate);

	const shownFeatured = featuredProjects.slice(0, PROJECT_SLICE_NUMBER);

	// Featured projects beyond the first few join the "more" list, templates excluded
	const allOtherProjects = [
		...otherProjects,
		...featuredProjects.slice(PROJECT_SLICE_NUMBER).filter((project) => !project.isTemplate),
	].map((project) => ({ ...project, tags: project.technologies }));

	const templateProjects = DATA.projects
		.filter((project) => project.isTemplate)
		.map((project) => ({ ...project, tags: project.technologies }));

	return (
		<div className="page">
			<PageIntro
				kicker="Projects"
				aside={`${DATA.projects.length} in total`}
				title="Things I *built.*"
				sub="CLIs, services and templates, mostly in Go and TypeScript. Most of them started as a fix for my own annoyance."
			/>

			<Reveal y={10} className="kicker label border-t border-border pt-3">
				<span>Featured</span>
				<span>{shownFeatured.length}</span>
			</Reveal>

			<div className="mt-[clamp(1.5rem,4vw,2.5rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
				{shownFeatured.map((project, index) => (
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

			<Reveal className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-card border border-border bg-card p-[clamp(1.25rem,2.6vw,1.75rem)]">
				<p className="max-w-[52ch] text-muted-foreground">
					Slate, Tether and Cortex have moved out and live at {DATA.rivetron.name} now, with a site
					of their own. Stuck on one of them? Drop the team a line.
				</p>
				<div className="flex flex-wrap gap-2">
					<a href={DATA.rivetron.site} target="_blank" rel="noopener noreferrer" className="chip">
						{new URL(DATA.rivetron.site).host}
						<Arrow className="size-3 opacity-60" />
					</a>
					<a href={`mailto:${DATA.rivetron.email}`} className="chip">
						{DATA.rivetron.email}
						<Arrow className="size-3 opacity-60" />
					</a>
				</div>
			</Reveal>

			<OtherSection projects={allOtherProjects} />

			<TemplatesSection templates={templateProjects} />
		</div>
	);
};

export default ProjectsPage;
