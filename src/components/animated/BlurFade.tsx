"use client";

import { type UseInViewOptions, useInView, useReducedMotion, type Variants } from "motion/react";
import { type FC, type ReactNode, useRef } from "react";

import { MotionDiv } from "../motion";

type BlurFadeProps = {
	blur?: string;
	delay?: number;
	yOffset?: number;
	/** Wait until scrolled into view (default); false animates on mount */
	inView?: boolean;
	duration?: number;
	inViewMargin?: UseInViewOptions["margin"];
	variant?: Variants;
	className?: string;
	children: ReactNode;
};

const BlurFade: FC<BlurFadeProps> = ({
	variant,
	children,
	className,
	delay = 0,
	yOffset = 16,
	blur = "4px",
	duration = 0.8,
	inView = true,
	inViewMargin = "0px 0px -8% 0px",
}) => {
	const ref = useRef<HTMLDivElement | null>(null);
	const reduce = useReducedMotion();

	const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
	const isInView = !inView || inViewResult;

	const defaultVariants: Variants = {
		hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
		visible: { y: 0, opacity: 1, filter: "blur(0px)" },
	};

	return (
		<MotionDiv
			ref={ref}
			initial={reduce ? false : "hidden"}
			variants={variant || defaultVariants}
			animate={isInView ? "visible" : "hidden"}
			transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
			className={className}
		>
			{children}
		</MotionDiv>
	);
};

export { BlurFade };
