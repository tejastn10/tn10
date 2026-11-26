import type { ProjectProps } from "@/containers/ProjectCard";

// ? Search across a project's title, description, purpose and tags; `query` is lowercased
const matchesProject = (project: ProjectProps, query: string): boolean =>
	[project.title, project.description, project.purpose, ...project.tags].some((field) =>
		field.toLowerCase().includes(query)
	);

export { matchesProject };
