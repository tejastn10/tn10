import type { CSSProperties, FC, SVGProps } from "react";

import { cx } from "@/utils/tailwind";

type Direction = "up-right" | "right" | "down" | "up" | "left";

type ArrowProps = SVGProps<SVGSVGElement> & { direction?: Direction };

const ROTATION: Record<Direction, number> = {
	"up-right": -45,
	right: 0,
	down: 90,
	up: -90,
	left: 180,
};

// ? One arrow for every pill, circle and text link; rotated rather than redrawn. It points with
// ? the CSS `rotate` property (not an inline transform) so the hover rules in globals.css can
// ? swing or nudge it.
const Arrow: FC<ArrowProps> = ({ direction = "up-right", className, style, ...props }) => (
	<svg
		viewBox="0 0 16 16"
		width="1em"
		height="1em"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.6}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		data-dir={direction}
		className={cx("arrow", className)}
		style={{ "--arrow-rot": `${ROTATION[direction]}deg`, ...style } as CSSProperties}
		{...props}
	>
		<path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
	</svg>
);

export { Arrow };
