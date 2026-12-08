import type { FC, ReactNode } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { SectionHead } from "./SectionHead";

type PageIntroProps = {
	kicker: string;
	aside?: ReactNode;
	/** Wrap the pixel word in asterisks */
	title: string;
	sub?: string;
	children?: ReactNode;
};

// ? The top of an inner page: kicker row, a huge headline that animates in on load, one line under
const PageIntro: FC<PageIntroProps> = ({ kicker, aside, title, sub, children }) => (
	<header className="pt-[clamp(1.5rem,4vw,3rem)] pb-[clamp(2.5rem,6vw,4.5rem)]">
		<SectionHead as="h1" kicker={kicker} aside={aside} title={title} size="huge" immediate />
		{sub && (
			<Reveal delay={0.25}>
				<p className="mt-[clamp(1.1rem,2.6vw,1.75rem)] max-w-[52ch] text-[clamp(1rem,1.8vw,1.2rem)] text-muted-foreground">
					{sub}
				</p>
			</Reveal>
		)}
		{children}
	</header>
);

export { PageIntro };
