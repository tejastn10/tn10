import type { JSX } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { PROJECT_SLICE_NUMBER } from "@/constants/values";
import { ProjectTile } from "@/containers/ProjectTile";
import { DATA } from "@/data/resume";
import { OtherSection } from "./other-section";
import { TemplatesSection } from "./templates-section";

export const metadata = {
	title: "Projects",
	description: "Here are most of the projects I have worked on and proud of.",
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

			<OtherSection projects={allOtherProjects} />

			<TemplatesSection templates={templateProjects} />
		</div>
	);
};

export default ProjectsPage;
