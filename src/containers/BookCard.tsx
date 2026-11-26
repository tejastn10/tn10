import Link from "next/link";
import type { FC } from "react";
import { Icons } from "@/components/icons/Icons";
import { READING_STATUS_LABEL, READING_STATUS_RIBBON, type ReadingStatus } from "@/constants/book";
import { formatShortDate } from "@/utils/date";
import { cx } from "@/utils/tailwind";

type BookCardProps = {
	slug: string;
	title: string;
	author: string;
	description: string;
	category: string;
	readingStatus: ReadingStatus;
	finishedOn?: string;
};

// ? A hardcover: ridged spine, page edges, a status ribbon, and a cover that opens on hover
const BookCard: FC<BookCardProps> = ({
	slug,
	title,
	author,
	description,
	category,
	readingStatus,
	finishedOn,
}) => {
	const formattedFinishedDate = finishedOn ? formatShortDate(finishedOn, { day: false }) : null;

	return (
		<Link
			href={`/books/${slug}`}
			className="group relative flex h-full pt-5 pr-1.5 [perspective:1200px]"
		>
			{/* Page edges, peeking out from under the cover */}
			<span
				aria-hidden="true"
				className="absolute top-[calc(1.25rem+6px)] bottom-1.5 right-0 left-4 border border-border bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,hsl(var(--border))_2px,hsl(var(--border))_3px)]"
			/>

			{/* Bookmark ribbon: tucked between the pages, sticking out above the top edge. It sits
			    outside the cover so it stays put while the cover swings, and rises on hover. */}
			<span
				aria-hidden="true"
				className={cx(
					"absolute top-0 right-8 z-[5] h-12 w-3.5 transition-transform duration-500 ease-out [clip-path:polygon(0_0,50%_5px,100%_0,100%_100%,0_100%)] group-hover:-translate-y-2",
					READING_STATUS_RIBBON[readingStatus]
				)}
			/>

			<div className="relative z-10 flex flex-1 origin-left border border-border bg-card transition-transform duration-500 ease-out group-hover:[transform:rotateY(-12deg)]">
				{/* Spine with head and tail bands */}
				<span aria-hidden="true" className="relative w-3 shrink-0 border-r border-border">
					{["top-2.5", "top-3.5", "bottom-2.5", "bottom-3.5"].map((ridge) => (
						<span key={ridge} className={cx("absolute inset-x-0 h-px bg-border", ridge)} />
					))}
				</span>

				<div className="flex flex-1 flex-col p-4 pr-6">
					<p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
						{category}
					</p>
					<h3 className="mt-2 text-sm font-bold leading-snug tracking-tight">{title}</h3>
					<p className="mt-1 font-mono text-xs tracking-wide text-muted-foreground">by {author}</p>

					<p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">
						{description}
					</p>

					<div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
						<span className={cx(readingStatus === "completed" && "text-foreground")}>
							{READING_STATUS_LABEL[readingStatus]}
						</span>
						{formattedFinishedDate && (
							<span className="inline-flex items-center gap-1.5">
								<Icons.check className="size-3" /> {formattedFinishedDate}
							</span>
						)}
					</div>
				</div>
			</div>
		</Link>
	);
};

export type { BookCardProps };
export { BookCard };
