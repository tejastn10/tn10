import type { FC } from "react";

import { Arrow } from "@/components/icons/Arrow";
import { CopyCommand } from "@/components/ui/CopyCommand";
import { slugify } from "@/utils/slug";
import { cx } from "@/utils/tailwind";

type ProjectProps = {
	title: string;
	href?: string;
	purpose: string;
	link?: string;
	description: string;
	tags: readonly string[];
	links?: readonly {
		icon: React.ReactNode;
		type: string;
		href: string;
	}[];
	className?: string;
};

// ? A small window: path in the title bar, the purpose as a prompt, the name big, links as chips.
// ? A "Curl" link becomes a copyable command line instead of a chip.
const ProjectCard: FC<ProjectProps> = ({
	href,
	tags,
	title,
	links,
	purpose,
	className,
	description,
}) => {
	return (
		<div
			className={cx(
				"group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-foreground",
				className
			)}
		>
			<div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
				{[0, 1, 2].map((light) => (
					<i
						key={light}
						className="size-2 rounded-full bg-border transition-colors duration-300 group-hover:bg-foreground"
						style={{ transitionDelay: `${light * 80}ms` }}
					/>
				))}
				<span className="label ml-2 truncate normal-case tracking-[0.02em]">
					~/projects/{slugify(title)}
				</span>
			</div>

			<div className="flex flex-1 flex-col p-5">
				<p className="label flex items-center gap-1.5">
					<span className="text-foreground">$</span>
					<span className="truncate">{purpose}</span>
					<span
						aria-hidden="true"
						className="h-3 w-1.5 shrink-0 bg-foreground opacity-0 group-hover:opacity-100 group-hover:animate-caret"
					/>
				</p>

				<h3 className="display mt-3 text-[clamp(1.6rem,3vw,2.1rem)]">
					{href ? (
						<a
							target="_blank"
							href={href}
							rel="noopener noreferrer"
							className="after:absolute after:inset-0"
						>
							{title}
						</a>
					) : (
						title
					)}
				</h3>

				<p className="mt-2.5 flex-1 text-[0.95rem] text-muted-foreground">{description}</p>

				{tags.length > 0 && (
					<div className="mt-5 flex flex-wrap gap-1.5">
						{tags.map((tag) => (
							<span key={tag} className="tag">
								{tag}
							</span>
						))}
					</div>
				)}

				{links && links.length > 0 && (
					<div className="relative z-10 mt-4 grid gap-3 border-t border-border pt-4">
						{links
							.filter((link) => link.type === "Curl")
							.map((link) => (
								<CopyCommand key={link.href} command={link.href} />
							))}
						<div className="flex flex-wrap gap-2">
							{links
								.filter((link) => link.type !== "Curl")
								.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className="chip group/link [&_svg]:size-3.5"
									>
										{link.icon}
										{link.type}
										<Arrow className="size-3 opacity-60" />
									</a>
								))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export type { ProjectProps };
export { ProjectCard };
