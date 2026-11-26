"use client";

import type { FC } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { PROJECTS_PER_PAGE } from "@/constants/values";
import { ProjectCard, type ProjectProps } from "@/containers/ProjectCard";
import { usePagedSearch } from "@/hooks/usePagedSearch";
import { matchesProject } from "@/utils/project";

type OtherSectionProps = {
	projects: ProjectProps[];
};

const OtherSection: FC<OtherSectionProps> = ({ projects }) => {
	const { search, onSearchChange, page, totalPages, paginated, goToPage } = usePagedSearch(
		projects,
		{ perPage: PROJECTS_PER_PAGE, matches: matchesProject }
	);

	return (
		<>
			<BlurFade delay={BLUR_FADE_DELAY * 8} className="border-t border-border pt-8 mt-8 block">
				<span className="section-label">[ Other ]</span>
				<h2 className="font-bold text-3xl mb-8 tracking-tighter">Other Projects</h2>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 10} className="flex w-full items-center mb-8 gap-2">
				<Input
					type="text"
					placeholder="Search projects..."
					value={search}
					onChange={onSearchChange}
				/>
			</BlurFade>

			<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 mx-auto">
				{paginated.length > 0 ? (
					paginated.map((project, id) => (
						<BlurFade key={project.title} delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
							<ProjectCard
								href={project.href}
								title={project.title}
								description={project.description}
								purpose={project.purpose}
								tags={project.tags}
								links={project.links}
							/>
						</BlurFade>
					))
				) : (
					<BlurFade delay={BLUR_FADE_DELAY * 12} className="col-span-1 md:col-span-2">
						<p className="text-muted-foreground text-center py-8">
							No projects found matching your search criteria.
						</p>
					</BlurFade>
				)}
			</div>

			{totalPages > 1 && (
				<BlurFade delay={BLUR_FADE_DELAY * 14} className="pb-12 md:pb-0">
					<PaginationControls page={page} totalPages={totalPages} onPageChange={goToPage} />
				</BlurFade>
			)}
		</>
	);
};

export { OtherSection };
