import type { FC } from "react";

import { Arrow } from "@/components/icons/Arrow";
import { cx } from "@/utils/tailwind";
import { ProjectPreview } from "./ProjectPreview";

type ProjectTileProps = {
	title: string;
	href: string;
	purpose: string;
	description: string;
	technologies: readonly string[];
	tone?: boolean;
};

// ? A featured project: a drawn preview on a card, then meta, a big name and the pitch
const ProjectTile: FC<ProjectTileProps> = ({
	title,
	href,
	purpose,
	description,
	technologies,
	tone,
}) => (
	<a href={href} target="_blank" rel="noopener noreferrer" className="group block">
		<div className={cx("preview", tone && "tone")}>
			<ProjectPreview title={title} />
			<span className="circle follow absolute right-3.5 bottom-3.5 z-10 border-foreground!">
				<Arrow />
			</span>
		</div>
		<div className="label mt-4 flex justify-between gap-3 border-t border-border pt-3">
			<span>{purpose}</span>
			<span>{technologies.slice(0, 2).join(" · ")}</span>
		</div>
		<h3 className="display mt-3.5 mb-2 text-[clamp(2rem,4.4vw,3.5rem)]">{title}</h3>
		<p className="max-w-[46ch] text-muted-foreground">{description}</p>
		<span className="tl mt-3.5">
			Source <Arrow className="size-3.5" />
		</span>
	</a>
);

export { ProjectTile };
