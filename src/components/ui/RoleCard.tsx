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
				<h4 className="flex items-baseline gap-2 text-sm font-semibold tracking-tight">
					{index !== undefined && (
						<span className="font-mono text-[10px] font-normal tracking-[0.1em] text-muted-foreground">
							{String(index + 1).padStart(2, "0")}
						</span>
					)}
					{title}
				</h4>
				{dates && (
					<time className="text-[11px] font-mono text-muted-foreground shrink-0 tabular-nums">
						{dates}
					</time>
				)}
			</div>

			<ul className="space-y-3">
				{description.map((task, index) => (
					<li
						key={index + task}
						className="grid grid-cols-[12px_1fr] gap-2 text-sm text-muted-foreground leading-relaxed"
					>
						<span className="mt-[5px] size-1.5 rounded-none bg-muted-foreground/30 shrink-0 justify-self-center" />
						<span>{task}</span>
					</li>
				))}
			</ul>
		</div>
	);
};

export { RoleCard };
