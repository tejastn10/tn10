import Link from "next/link";
import type { FC } from "react";
import { Icons } from "@/components/icons/Icons";

import { Badge } from "@/components/ui/Badge";
import { cx } from "@/utils/tailwind";

type TemplateCardProps = {
	title: string;
	href?: string;
	description: string;
	tags?: readonly string[];
	className?: string;
};

// ? Crop marks at each corner: [position, which two borders draw the L, inward slide on hover]
const CORNERS = [
	["top-0 left-0", "border-t border-l", "group-hover:translate-x-1 group-hover:translate-y-1"],
	["top-0 right-0", "border-t border-r", "group-hover:-translate-x-1 group-hover:translate-y-1"],
	["bottom-0 left-0", "border-b border-l", "group-hover:translate-x-1 group-hover:-translate-y-1"],
	[
		"bottom-0 right-0",
		"border-b border-r",
		"group-hover:-translate-x-1 group-hover:-translate-y-1",
	],
] as const;

// ? A template sheet: dashed cut line with crop marks that close in and "cut" it on hover
const TemplateCard: FC<TemplateCardProps> = ({ href, title, tags, description, className }) => {
	return (
		<Link
			href={href || "#"}
			target="_blank"
			rel="noopener noreferrer"
			className={cx("group relative flex h-full flex-col p-2", className)}
		>
			{CORNERS.map(([position, borders, slide]) => (
				<span
					key={position}
					aria-hidden="true"
					className={cx(
						"absolute size-3 border-muted-foreground/60 transition-transform duration-300 ease-out",
						position,
						borders,
						slide
					)}
				/>
			))}

			<div className="flex flex-1 flex-col border border-dashed border-border bg-card p-4 transition-colors duration-300 group-hover:border-solid group-hover:border-foreground/40">
				<div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
					<span className="flex items-center gap-1.5">
						<span className="size-3">{Icons.template()}</span> Template
					</span>
					<span className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 touch:translate-x-0 touch:opacity-100">
						Use →
					</span>
				</div>

				<h3 className="mt-3 truncate text-base font-medium tracking-tight text-foreground">
					{title}
				</h3>
				<p className="flex-1 pt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>

				{tags && tags.length > 0 && (
					<div className="mt-4 flex flex-wrap gap-1">
						{tags.slice(0, 3).map((tag) => (
							<Badge className="px-1.5 py-0.5 text-[10px]" variant="outline" key={tag}>
								{tag}
							</Badge>
						))}
						{tags.length > 3 && (
							<span className="self-center font-mono text-[10px] text-muted-foreground">
								+{tags.length - 3}
							</span>
						)}
					</div>
				)}
			</div>
		</Link>
	);
};

export { TemplateCard };
