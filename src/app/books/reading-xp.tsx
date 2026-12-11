"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { cx } from "@/utils/tailwind";

const GOAL = 24;

type ShelfBook = { slug: string; title: string; author: string; finishedOn?: string };

// ? Stable per-title variety, so the shelf looks hand-stacked but renders the same everywhere
const seed = (text: string): number =>
	[...text].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
const SPINE_HEIGHT = ["h-11", "h-12", "h-13", "h-14"];
const SPINE_WIDTH = ["w-2 sm:w-3", "w-2.5 sm:w-3.5", "w-3 sm:w-4"];

const finishedLabel = (date?: string): string =>
	date
		? new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
		: "finished";

const statusFor = (count: number): string =>
	count >= GOAL
		? "✦ complete"
		: count >= GOAL * 0.7
			? "almost there"
			: count >= GOAL * 0.4
				? "halfway"
				: "in progress";

type ShelfProps = { year: number; books: ShelfBook[]; rowDelay: number };

// ? One year as a shelf: a spine per finished book (links to its notes), dashed slots for the
// ? rest of the goal, a ledge underneath. Hovering a spine lifts it and names it in the readout
const Shelf = ({ year, books, rowDelay }: ShelfProps) => {
	const [active, setActive] = useState<ShelfBook | null>(null);
	const empty = Math.max(GOAL - books.length, 0);

	return (
		<div>
			<div className="label mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
				<span className="flex items-baseline gap-2">
					<span className="text-muted-foreground tabular-nums">{year}</span>
					<span className="font-bold text-foreground tabular-nums">
						{books.length >= GOAL ? books.length : `${books.length} / ${GOAL}`}
					</span>
					<span className="text-muted-foreground">{statusFor(books.length)}</span>
				</span>
				<span aria-hidden="true" className="min-h-4 truncate text-muted-foreground touch:hidden">
					{active
						? `${active.title} — ${active.author} · ${finishedLabel(active.finishedOn)}`
						: books.length > 0
							? "hover a spine"
							: ""}
				</span>
			</div>

			<motion.ul
				aria-label={`Books finished in ${year}`}
				className="flex items-end gap-px sm:gap-0.5"
				initial="hidden"
				animate="visible"
				variants={{ visible: { transition: { staggerChildren: 0.03, delayChildren: rowDelay } } }}
			>
				{books.map((book) => {
					const hash = seed(book.title);
					return (
						<motion.li
							key={book.slug}
							// Width lives on the item so a crowded year shrinks its spines instead of wrapping
							className={cx("min-w-0", SPINE_WIDTH[(hash >>> 3) % SPINE_WIDTH.length])}
							variants={{ hidden: { scaleY: 0, opacity: 0 }, visible: { scaleY: 1, opacity: 1 } }}
							style={{ originY: 1 }}
							transition={{ duration: 0.2 }}
						>
							<Link
								href={`/books/${book.slug}`}
								aria-label={`${book.title} by ${book.author}`}
								onMouseEnter={() => setActive(book)}
								onFocus={() => setActive(book)}
								className={cx(
									"flex w-full flex-col justify-between rounded-t-[3px] bg-foreground/75 py-1.5 transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:bg-foreground focus-visible:-translate-y-1 focus-visible:bg-foreground",
									SPINE_HEIGHT[hash % SPINE_HEIGHT.length]
								)}
							>
								{/* Bands near the head and foot of the spine */}
								<span aria-hidden="true" className="mx-0.5 h-px bg-background/50" />
								<span aria-hidden="true" className="mx-0.5 h-px bg-background/50" />
							</Link>
						</motion.li>
					);
				})}
				{Array.from({ length: empty }, (_, i) => (
					<motion.li
						key={`slot-${i}`}
						aria-hidden="true"
						className="h-12 w-2.5 rounded-t-[3px] border border-dashed border-border sm:w-3"
						variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
						transition={{ duration: 0.15 }}
					/>
				))}
			</motion.ul>
			{/* The ledge */}
			<div aria-hidden="true" className="h-1.5 rounded-full bg-border" />
		</div>
	);
};

type ReadingXPProps = {
	lastYear: number;
	lastYearBooks: ShelfBook[];
	currentYear: number;
	currentYearBooks: ShelfBook[];
};

export const ReadingXP = ({
	lastYear,
	lastYearBooks,
	currentYear,
	currentYearBooks,
}: ReadingXPProps) => (
	<div className="mt-4 space-y-8">
		<Shelf year={currentYear} books={currentYearBooks} rowDelay={0} />
		<Shelf year={lastYear} books={lastYearBooks} rowDelay={0.4} />
	</div>
);
