"use client";

import type { FC } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { PROJECTS_PER_PAGE } from "@/constants/values";
import type { ProjectProps } from "@/containers/ProjectCard";
import { TemplateCard } from "@/containers/TemplateCard";
import { usePagedSearch } from "@/hooks/usePagedSearch";
import { matchesProject } from "@/utils/project";

type TemplatesSectionProps = {
	templates: ProjectProps[];
};

const TemplatesSection: FC<TemplatesSectionProps> = ({ templates }) => {
	const { search, onSearchChange, page, totalPages, paginated, goToPage } = usePagedSearch(
		templates,
		{ perPage: PROJECTS_PER_PAGE, matches: matchesProject }
	);

	return (
		<>
			<BlurFade delay={BLUR_FADE_DELAY * 8} className="border-t border-border pt-8 mt-8 block">
				<span className="section-label">[ Templates ]</span>
				<h2 className="font-bold text-3xl mb-8 tracking-tighter">Template Projects</h2>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 10} className="flex w-full items-center mb-8 gap-2">
				<Input
					type="text"
					placeholder="Search templates..."
					value={search}
					onChange={onSearchChange}
				/>
			</BlurFade>

			<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 mx-auto">
				{paginated.length > 0 ? (
					paginated.map((project, id) => (
						<BlurFade key={project.title} delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
							<TemplateCard
								href={project.href}
								title={project.title}
								description={project.description}
								tags={project.tags}
							/>
						</BlurFade>
					))
				) : (
					<BlurFade delay={BLUR_FADE_DELAY * 12} className="col-span-1 md:col-span-2">
						<p className="text-muted-foreground text-center py-8">
							No templates found matching your search criteria.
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

export { TemplatesSection };
