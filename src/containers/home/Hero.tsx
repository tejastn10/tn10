"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type FC, useRef } from "react";

import { EASE } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { DATA } from "@/data/resume";

// ? The handle fills the width and rises letter by letter, then the pixel square lands and the
// ? full name settles in underneath. Scrolling
// ? away fades and lifts it a little, so the page reads as moving past it.
const Hero: FC = () => {
	const ref = useRef<HTMLElement | null>(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
	const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-14%"]);
	const opacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.15]);

	return (
		<section
			ref={ref}
			className="page grid min-h-[min(calc(100svh-6rem),34rem)] grid-rows-[auto_1fr_auto] pb-8 md:min-h-[calc(100svh-6rem)]"
		>
			<motion.p
				className="label justify-self-center text-center"
				initial={reduce ? false : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
			>
				Software engineer · Bangalore · since 2021
			</motion.p>

			<motion.div style={{ y, opacity }} className="self-center">
				<h1>
					<span className="sr-only">
						{DATA.logoName}, {DATA.name}
					</span>
					<span aria-hidden="true" className="name flex items-baseline">
						{DATA.logoName.split("").map((letter, index) => (
							<span
								key={letter + String(index)}
								className="-my-[0.22em] inline-block overflow-hidden py-[0.22em]"
							>
								<motion.span
									className="inline-block"
									initial={reduce ? false : { y: "140%" }}
									animate={{ y: "0%" }}
									transition={{ duration: 1.1, ease: EASE, delay: 0.15 + index * 0.06 }}
								>
									{letter}
								</motion.span>
							</span>
						))}
						<motion.span
							className="pxd"
							initial={reduce ? false : { scale: 0, rotate: -90 }}
							animate={{ scale: 1, rotate: 0 }}
							transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.8 }}
						/>
					</span>
					<span
						aria-hidden="true"
						className="mt-[clamp(0.75rem,1.8vw,1.6rem)] flex flex-wrap gap-x-[0.28em] font-display text-[clamp(2rem,6.2vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.06em]"
					>
						{DATA.name.split(" ").map((word, index) => (
							<span
								key={word}
								className="-mt-[0.06em] -mb-[0.18em] inline-block overflow-hidden pt-[0.06em] pb-[0.18em]"
							>
								<motion.span
									className="inline-block"
									initial={reduce ? false : { y: "120%" }}
									animate={{ y: "0%" }}
									transition={{ duration: 1, ease: EASE, delay: 0.55 + index * 0.08 }}
								>
									{word}
								</motion.span>
							</span>
						))}
					</span>
				</h1>
			</motion.div>

			<motion.div
				className="grid items-end gap-6 text-[clamp(0.9rem,1.4vw,1rem)] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
				initial={reduce ? false : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}
			>
				<p className="max-w-[34ch]">
					Technical Lead at Habuild. Before that, four years building Rocketium's video editor and
					export pipeline.
				</p>
				<a href="#about" aria-label="Scroll to about" className="circle hidden md:grid">
					<motion.span
						className="grid"
						animate={reduce ? undefined : { y: [0, 4, 0] }}
						transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
					>
						<Arrow direction="down" />
					</motion.span>
				</a>
				<p className="max-w-[34ch] text-muted-foreground md:justify-self-end md:text-right">
					I write about databases, runtimes and outages, mostly so I don't have to learn it all
					twice.
				</p>
			</motion.div>
		</section>
	);
};

export { Hero };
