import type { FC } from "react";

type RoleCardProps = {
	/** Position in the company's role list, shown as "01", "02" */
	index?: number;
	title: string;
	dates?: string;
	description: readonly string[];
};

// ? A stop on the company's line: a marker sits on the left rule, and the role is numbered
const RoleCard: FC<RoleCardProps> = ({ index, title, dates, description }) => {
	return (
		<div className="group/role py-5 first:pt-2 last:pb-2 border-b border-border/50 last:border-0">
			<div className="relative flex items-baseline justify-between gap-2 flex-wrap mb-4">
				<span
					aria-hidden="true"
					className="absolute top-1.5 -left-[20.5px] size-2 border border-border bg-card transition-colors duration-300 group-hover/role:bg-foreground"
				/>
				<h4 className="flex items-baseline gap-2 font-display text-lg font-bold tracking-[-0.03em]">
					{index !== undefined && (
						<span className="label">{String(index + 1).padStart(2, "0")}</span>
					)}
					{title}
				</h4>
				{dates && <time className="label shrink-0 tabular-nums">{dates}</time>}
			</div>

			<ul className="space-y-3">
				{description.map((task, index) => (
					<li
						key={index + task}
						className="grid grid-cols-[1.1rem_1fr] gap-1 text-[0.95rem] leading-relaxed text-muted-foreground"
					>
						<span aria-hidden="true" className="bullet" />
						<span>{task}</span>
					</li>
				))}
			</ul>
		</div>
	);
};

export { RoleCard };
