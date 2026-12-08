import type { FC, ReactNode } from "react";

import { Headline, Reveal } from "@/components/animated/Reveal";
import { cx } from "@/utils/tailwind";

type SectionHeadProps = {
	/** "01 / About" */
	kicker: string;
	/** Right side of the kicker row */
	aside?: ReactNode;
	/** Headline text; wrap the pixel word in asterisks */
	title: string;
	size?: "big" | "huge";
	as?: "h1" | "h2";
	immediate?: boolean;
	className?: string;
};

// ? Every section opens the same way: a mono kicker row, then one big tight headline
const SectionHead: FC<SectionHeadProps> = ({
	kicker,
	aside,
	title,
	size = "big",
	as = "h2",
	immediate,
	className,
}) => (
	<div className={className}>
		<Reveal y={10} className="kicker label border-t border-border pt-3">
			<span>{kicker}</span>
			{aside && <span>{aside}</span>}
		</Reveal>
		<Headline
			as={as}
			text={title}
			immediate={immediate}
			className={cx(
				"mt-[clamp(1.1rem,3.2vw,2.75rem)]",
				size === "huge" ? "text-[clamp(3.75rem,12vw,11rem)]" : "text-[clamp(2.75rem,8vw,7.5rem)]"
			)}
		/>
	</div>
);

export { SectionHead };
