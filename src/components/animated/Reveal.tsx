"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ElementType, type FC, Fragment, type ReactNode } from "react";

import { cx } from "@/utils/tailwind";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
	children: ReactNode;
	className?: string;
	delay?: number;
	/** Distance travelled upward, in px */
	y?: number;
	as?: "div" | "section" | "li" | "article" | "header" | "span" | "p";
};

// ? Fades and lifts its children the first time they scroll into view
const Reveal: FC<RevealProps> = ({ children, className, delay = 0, y = 28, as = "div" }) => {
	const reduce = useReducedMotion();
	const Comp = motion[as];

	return (
		<Comp
			className={className}
			initial={reduce ? false : { opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "0px 0px -12% 0px" }}
			transition={{ duration: 0.9, ease: EASE, delay }}
		>
			{children}
		</Comp>
	);
};

type HeadlineProps = {
	/** Plain text; wrap the one emphasis phrase in asterisks: "Backends that *stay up.*" */
	text: string;
	as?: ElementType;
	className?: string;
	delay?: number;
	/** Animate on mount instead of on scroll (for headings above the fold) */
	immediate?: boolean;
};

type Token = { word: string; em: boolean };

const tokenize = (text: string): Token[] => {
	const tokens: Token[] = [];
	text.split(/(\*[^*]+\*)/).forEach((part) => {
		if (!part) return;
		const em = part.startsWith("*") && part.endsWith("*");
		const body = em ? part.slice(1, -1) : part;
		for (const word of body.split(/\s+/).filter(Boolean)) {
			tokens.push({ word, em });
		}
	});
	return tokens;
};

// ? Each word rises out of its own mask, staggered; the *emphasis* words render in the pixel face
const Headline: FC<HeadlineProps> = ({
	text,
	as: Tag = "h2",
	className,
	delay = 0,
	immediate = false,
}) => {
	const reduce = useReducedMotion();
	const tokens = tokenize(text);
	const trigger = immediate
		? { animate: "shown" }
		: { whileInView: "shown", viewport: { once: true, margin: "0px 0px -10% 0px" } };

	return (
		<Tag className={cx("display", className)} aria-label={text.replaceAll("*", "")}>
			<motion.span
				aria-hidden="true"
				className="block"
				initial={reduce ? false : "hidden"}
				{...trigger}
				transition={{ staggerChildren: 0.06, delayChildren: delay }}
			>
				{tokens.map((token, index) => {
					const Word = token.em ? "em" : Fragment;
					return (
						<Fragment key={index}>
							<span className="-my-[0.04em] inline-block overflow-hidden pt-[0.04em] pb-[0.22em] -mb-[0.22em] align-bottom">
								<motion.span
									className="inline-block"
									variants={{ hidden: { y: "130%" }, shown: { y: "0%" } }}
									transition={{ duration: 0.9, ease: EASE }}
								>
									<Word>{token.word}</Word>
								</motion.span>
							</span>
							{index < tokens.length - 1 && " "}
						</Fragment>
					);
				})}
			</motion.span>
		</Tag>
	);
};

export { EASE, Headline, Reveal };
