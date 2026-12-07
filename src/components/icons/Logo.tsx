import type { FC, SVGProps } from "react";
import { LOGO_10, LOGO_TN } from "./logo-paths";

type LogoProps = SVGProps<SVGSVGElement> & {
	/** Square ground; defaults to the current text colour */
	ground?: string;
	/** The pixel "tn" and the "10"; defaults to the page background */
	mark?: string;
	/** Rounded tile instead of the square original */
	rounded?: boolean;
};

// ? The tn10 mark from /logo.svg, unchanged artwork, filled from theme tokens so it inverts with
// ? the theme and inside .inv bands
const Logo: FC<LogoProps> = ({
	ground = "currentColor",
	mark = "hsl(var(--background))",
	rounded = false,
	...props
}) => (
	<svg
		viewBox="0 0 200 200"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		{...props}
	>
		<rect width="200" height="200" rx={rounded ? 36 : 0} fill={ground} />
		<path d={LOGO_TN} fill={mark} />
		<path d={LOGO_10} fill={mark} />
	</svg>
);

export { Logo };
