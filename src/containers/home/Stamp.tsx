import type { FC } from "react";

import { Logo } from "@/components/icons/Logo";

const RING = "TEJAS NIKHAR · TN10 · SINCE 2021 · ";

// ? An ink stamp, tilted, with the logo in the middle and a slow ring of type around it
const Stamp: FC = () => (
	<div className="relative grid aspect-square w-[clamp(8rem,15vw,12rem)] rotate-[8deg] place-items-center rounded-card bg-foreground text-background transition-transform duration-700 ease-out-expo hover:rotate-[2deg] hover:scale-[1.03]">
		<svg
			viewBox="0 0 100 100"
			className="absolute top-[7%] left-[7%] size-[86%] animate-spin-slow"
			aria-hidden="true"
		>
			<defs>
				<path id="stamp-ring" d="M50 50m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0" />
			</defs>
			<text className="fill-current font-mono text-[9px] font-semibold">
				<textPath href="#stamp-ring" textLength="256" lengthAdjust="spacing">
					{RING}
				</textPath>
			</text>
		</svg>
		<Logo ground="currentColor" mark="hsl(var(--foreground))" className="w-[42%]" rounded />
	</div>
);

export { Stamp };
