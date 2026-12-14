import Link from "next/link";
import type { FC } from "react";

// ? The books easter egg: a faint pixel shelf tucked into the left edge. On hover it becomes a card
// ? tab and slides out, one spine is pulled up, one tips over, and "psst" reads "books".
const ShelfTab: FC = () => (
	<Link
		href="/books"
		aria-label="Books"
		className="group fixed top-1/2 left-0 z-20 hidden -translate-x-1 -translate-y-1/2 flex-col items-center gap-2 rounded-r-xl border border-l-0 border-transparent py-3 pr-1.5 pl-2.5 text-muted-foreground/35 transition-[translate,color,border-color,background-color] duration-500 ease-out-expo hover:translate-x-0 hover:border-border hover:bg-card/80 hover:text-foreground focus-visible:translate-x-0 focus-visible:text-foreground sm:flex"
	>
		<svg viewBox="0 0 20 18" className="size-4 overflow-visible" aria-hidden="true">
			{/* Ledge */}
			<rect x="0" y="16.5" width="20" height="1.5" rx="0.75" fill="currentColor" />
			{/* Spine 1 */}
			<rect x="1.5" y="6" width="4" height="10.5" fill="currentColor" />
			<rect x="1.5" y="8" width="4" height="0.9" className="fill-background" />
			{/* Spine 2: pulled up */}
			<g className="transition-transform duration-500 ease-out-expo motion-safe:group-hover:-translate-y-[3px]">
				<rect x="6.5" y="2.5" width="4.5" height="14" fill="currentColor" />
				<rect x="6.5" y="4.5" width="4.5" height="0.9" className="fill-background" />
				<rect x="6.5" y="13.5" width="4.5" height="0.9" className="fill-background" />
			</g>
			{/* Spine 3: tips over */}
			<rect
				x="12"
				y="7.5"
				width="3.5"
				height="9"
				fill="currentColor"
				className="origin-bottom-right transition-transform duration-500 ease-out-expo [transform-box:fill-box] motion-safe:group-hover:rotate-[24deg]"
			/>
			{/* A pixel bookend */}
			<rect x="17" y="13.5" width="3" height="3" fill="currentColor" />
		</svg>

		<span className="grid font-mono text-[9px] tracking-[0.22em] uppercase [writing-mode:vertical-rl]">
			<span className="col-start-1 row-start-1 transition-opacity duration-300 group-hover:opacity-0">
				psst
			</span>
			<span className="col-start-1 row-start-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
				books
			</span>
		</span>
	</Link>
);

export { ShelfTab };
