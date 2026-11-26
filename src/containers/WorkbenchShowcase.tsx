import Link from "next/link";
import type { FC } from "react";
import { Icons } from "@/components/icons/Icons";
import { DATA } from "@/data/resume";
import { cx } from "@/utils/tailwind";

const plateLink =
	"inline-flex items-center gap-1.5 border border-border bg-background px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:border-foreground/40 hover:text-foreground";

// ? A socket: hollow at rest, lit when its group is hovered
const Jack: FC<{ className?: string }> = ({ className = "group-hover:bg-foreground" }) => (
	<span
		aria-hidden="true"
		className="grid size-3 shrink-0 place-items-center rounded-full border border-muted-foreground/60"
	>
		<span
			className={cx("size-1 rounded-full bg-border transition-colors duration-300", className)}
		/>
	</span>
);

// ? Cables fanning from the agent jacks into the hub; a signal travels along them on hover
const PatchCables: FC<{ count: number }> = ({ count }) => (
	<svg
		viewBox="0 0 100 100"
		preserveAspectRatio="none"
		className="hidden h-auto w-16 shrink-0 md:block lg:w-24"
		aria-hidden="true"
	>
		{Array.from({ length: count }, (_, i) => {
			const y = ((i + 0.5) / count) * 100;
			return (
				<path
					key={y}
					d={`M0 ${y} C 50 ${y}, 50 50, 100 50`}
					fill="none"
					vectorEffect="non-scaling-stroke"
					className="wb-cable stroke-muted-foreground/50"
					strokeWidth={1}
				/>
			);
		})}
	</svg>
);

// ? A patch bay: every agent plugs into the same workbench. Agent jacks on the left, cables
// ? into the hub plate, and the highlights as modules with their own jacks
const WorkbenchShowcase: FC = () => {
	const { title, tagline, href, site, agents, highlights, technologies } = DATA.workbench;

	return (
		<div className="group border border-border bg-card p-5 sm:p-6">
			<div className="flex flex-col md:flex-row md:items-stretch">
				<ul className="flex flex-wrap gap-2 md:flex-col md:justify-around md:gap-3 md:py-2">
					{agents.map((agent) => (
						<li
							key={agent}
							className="inline-flex items-center gap-2 border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
						>
							<Jack />
							{agent}
						</li>
					))}
				</ul>

				<PatchCables count={agents.length} />
				<span aria-hidden="true" className="ml-6 h-4 w-px bg-muted-foreground/50 md:hidden" />

				<div className="relative flex-1 border border-foreground/30 bg-background p-5">
					<span className="absolute top-1/2 -left-[7px] hidden -translate-y-1/2 md:block">
						<Jack className="bg-foreground/60 group-hover:bg-foreground" />
					</span>
					<h3 className="flex items-center gap-2.5 font-mono text-lg font-semibold uppercase tracking-[0.18em]">
						{Icons.gear({
							className: "size-5 transition-transform duration-700 group-hover:rotate-90",
						})}
						{title}
					</h3>
					<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tagline}</p>
					<div className="mt-4 flex flex-wrap gap-2">
						{site && (
							<Link href={site} target="_blank" rel="noopener noreferrer" className={plateLink}>
								{Icons.link({ className: "size-3" })} Website ↗
							</Link>
						)}
						<Link href={href} target="_blank" rel="noopener noreferrer" className={plateLink}>
							{Icons.github({ className: "size-3" })} Source ↗
						</Link>
					</div>
				</div>
			</div>

			<ul className="mt-5 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
				{highlights.map((highlight, index) => (
					<li key={highlight} className="group/mod bg-card px-4 py-3">
						<div className="flex items-center justify-between">
							<span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
								Mod {String(index + 1).padStart(2, "0")}
							</span>
							<Jack className="group-hover/mod:bg-foreground" />
						</div>
						{/* leading-6 leaves room around the bordered inline code; `!` because the global
						    `* { line-height }` and inline-code rules are unlayered and beat utilities */}
						<p className="mt-2 text-sm leading-6! text-muted-foreground">
							{/* `text` in the data is code: odd segments of a split on backticks */}
							{highlight.split(/`([^`]+)`/).map((part, i) =>
								i % 2 === 1 ? (
									<code key={part} className="mx-0.5 whitespace-nowrap text-xs!">
										{part}
									</code>
								) : (
									part
								)
							)}
						</p>
					</li>
				))}
			</ul>

			<div className="mt-4 flex flex-wrap items-center gap-2">
				<span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
					Runs on
				</span>
				{technologies.map((tech) => (
					<span
						key={tech}
						className="inline-flex items-center gap-1.5 border border-border bg-background px-2 py-0.5 font-mono text-xs text-foreground"
					>
						<span aria-hidden="true" className="h-2 w-1 bg-muted-foreground/60" />
						{tech}
					</span>
				))}
			</div>
		</div>
	);
};

export { WorkbenchShowcase };
