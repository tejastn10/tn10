"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type FC, useEffect, useRef, useState } from "react";

import { EASE } from "@/components/animated/Reveal";
import { CLIPBOARD_COPY_DELAY } from "@/constants/ui";
import { cx } from "@/utils/tailwind";

type CopyCommandProps = {
	command: string;
	className?: string;
};

type Status = "idle" | "copied" | "failed";

const CopyGlyph: FC = () => (
	<svg
		viewBox="0 0 16 16"
		width="1em"
		height="1em"
		aria-hidden="true"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.6}
	>
		<rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
		<path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5" />
	</svg>
);

const CheckGlyph: FC = () => (
	<svg
		viewBox="0 0 16 16"
		width="1em"
		height="1em"
		aria-hidden="true"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
	>
		<motion.path
			d="M3 8.5 6.5 12 13 4.5"
			initial={{ pathLength: 0 }}
			animate={{ pathLength: 1 }}
			transition={{ duration: 0.35, ease: EASE, delay: 0.08 }}
		/>
	</svg>
);

// ? A one-line terminal: the prompt and the command (scrolls sideways if long), and a disc that
// ? copies it. On copy, ink sweeps across the pill, the disc flips to a drawn check and the label
// ? reads "Copied" until it resets.
const CopyCommand: FC<CopyCommandProps> = ({ command, className }) => {
	const [status, setStatus] = useState<Status>("idle");
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const reduce = useReducedMotion();

	useEffect(
		() => () => {
			if (timer.current) clearTimeout(timer.current);
		},
		[]
	);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(command);
			setStatus("copied");
		} catch {
			setStatus("failed");
		}
		if (timer.current) clearTimeout(timer.current);
		timer.current = setTimeout(() => setStatus("idle"), CLIPBOARD_COPY_DELAY);
	};

	const copied = status === "copied";

	return (
		<button
			type="button"
			onClick={copy}
			aria-label={`Copy command: ${command}`}
			className={cx(
				"group/copy relative isolate flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-border bg-background py-1.5 pr-1.5 pl-4 text-left transition-colors duration-300 hover:border-foreground",
				className
			)}
		>
			{/* Ink sweep */}
			<motion.span
				aria-hidden="true"
				className="absolute inset-0 -z-10 origin-left rounded-full bg-foreground"
				initial={false}
				animate={{ scaleX: copied ? 1 : 0, opacity: copied ? 1 : 0 }}
				transition={reduce ? { duration: 0 } : { duration: copied ? 0.55 : 0.4, ease: EASE }}
			/>

			<span
				className={cx(
					"font-mono text-xs transition-colors duration-300",
					copied ? "text-background/60" : "text-muted-foreground"
				)}
			>
				$
			</span>
			<span
				className={cx(
					"min-w-0 flex-1 overflow-hidden font-mono text-xs whitespace-nowrap transition-colors duration-300 [mask-image:linear-gradient(to_right,#000_85%,transparent)]",
					copied ? "text-background" : "text-foreground"
				)}
			>
				{command}
			</span>

			<span
				aria-live="polite"
				className="relative grid h-8 shrink-0 place-items-center overflow-hidden"
			>
				<AnimatePresence mode="popLayout" initial={false}>
					<motion.span
						key={status}
						className={cx(
							"label text-[0.68rem] whitespace-nowrap",
							copied ? "text-background" : status === "failed" && "text-destructive"
						)}
						initial={{ y: 14, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: -14, opacity: 0 }}
						transition={{ duration: 0.3, ease: EASE }}
					>
						{copied ? "Copied" : status === "failed" ? "Press ⌘C" : "Copy"}
					</motion.span>
				</AnimatePresence>
			</span>

			<span
				className={cx(
					"grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300",
					copied
						? "bg-background text-foreground"
						: "bg-foreground text-background group-hover/copy:-rotate-12 group-active/copy:scale-90"
				)}
			>
				<AnimatePresence mode="wait" initial={false}>
					<motion.span
						key={copied ? "check" : "copy"}
						className="grid"
						initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
						animate={{ scale: 1, rotate: 0, opacity: 1 }}
						exit={{ scale: 0.4, rotate: 45, opacity: 0 }}
						transition={{ duration: 0.25, ease: EASE }}
					>
						{copied ? <CheckGlyph /> : <CopyGlyph />}
					</motion.span>
				</AnimatePresence>
			</span>
		</button>
	);
};

export { CopyCommand };
