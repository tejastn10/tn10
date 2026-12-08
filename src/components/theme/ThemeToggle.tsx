"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { type FC, useEffect, useState } from "react";

import { cx } from "@/utils/tailwind";

// ? Paper / ink switch: a circle button whose glyph turns over when the theme flips
const ThemeToggle: FC<{ className?: string }> = ({ className }) => {
	const { resolvedTheme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => setMounted(true), []);

	const isDark = mounted && resolvedTheme === "dark";

	return (
		<button
			type="button"
			onClick={() => setTheme(isDark ? "light" : "dark")}
			aria-label={isDark ? "Switch to paper (light) theme" : "Switch to ink (dark) theme"}
			className={cx("circle cursor-pointer overflow-hidden size-10! text-base!", className)}
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.svg
					key={isDark ? "moon" : "sun"}
					viewBox="0 0 16 16"
					width="1em"
					height="1em"
					aria-hidden="true"
					initial={{ y: 14, rotate: -60, opacity: 0 }}
					animate={{ y: 0, rotate: 0, opacity: 1 }}
					exit={{ y: -14, rotate: 60, opacity: 0 }}
					transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
				>
					{isDark ? (
						// Pixel moon
						<path fill="currentColor" d="M6 2h4v2H8v2H6v4h2v2h4v-2h2v2h-2v2H6v-2H4v-2H2V6h2V4h2z" />
					) : (
						// Pixel sun
						<path
							fill="currentColor"
							d="M7 0h2v2H7zM7 14h2v2H7zM0 7h2v2H0zM14 7h2v2h-2zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"
						/>
					)}
				</motion.svg>
			</AnimatePresence>
		</button>
	);
};

export { ThemeToggle };
