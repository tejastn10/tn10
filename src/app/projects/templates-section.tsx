"use client";

import type { FC } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { SectionHead } from "@/components/ui/SectionHead";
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
		<section className="pt-[clamp(4rem,9vw,7rem)]">
			<SectionHead kicker="Templates" aside={`${templates.length}`} title="Start *here.*" />

			<Reveal className="mt-[clamp(1.75rem,4vw,2.5rem)] mb-8 max-w-md">
				<Input
					type="text"
					placeholder="Search templates..."
					value={search}
					onChange={onSearchChange}
				/>
			</Reveal>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mx-auto">
				{paginated.length > 0 ? (
					paginated.map((project, id) => (
						<Reveal key={project.title} delay={(id % 3) * 0.06} className="h-full">
							<TemplateCard
								href={project.href}
								title={project.title}
								description={project.description}
								tags={project.tags}
							/>
						</Reveal>
					))
				) : (
					<p className="py-10 text-center text-muted-foreground md:col-span-2">
						No templates found matching your search criteria.
					</p>
				)}
			</div>

			{totalPages > 1 && (
				<PaginationControls
					page={page}
					totalPages={totalPages}
					onPageChange={goToPage}
					className="mt-8"
				/>
			)}
		</section>
	);
};

export { TemplatesSection };
