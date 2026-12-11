import Link from "next/link";
import type { FC } from "react";

import { Arrow } from "@/components/icons/Arrow";
import { BookArt } from "@/components/ui/BookArt";
import { READING_STATUS_LABEL, type ReadingStatus } from "@/constants/book";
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

// ? A book as a card, laid out like the blog's: the book stood on a cover panel, then the byline,
// ? the title and the pitch. `index` alternates the panel tone like a checkerboard.
const BookCard: FC<BookCardProps & { index: number }> = ({
	slug,
	title,
	author,
	description,
	category,
	readingStatus,
	finishedOn,
	index,
}) => {
	const finished = finishedOn ? formatShortDate(finishedOn, { day: false }) : null;

	return (
		<Link href={`/books/${slug}`} className="group block">
			<div className={cx("preview cover", (index % 4 === 1 || index % 4 === 2) && "tone")}>
				<span className="label absolute top-4 left-4.5 z-10 max-w-[70%] truncate">{category}</span>
				<BookArt slug={slug} title={title} author={author} status={readingStatus} />
				<span className="circle follow absolute right-3.5 bottom-3.5 z-10 border-foreground!">
					<Arrow />
				</span>
			</div>

			<div className="label mt-4 flex justify-between gap-3 border-t border-border pt-3">
				<span className="truncate">{author}</span>
				<span className="shrink-0">
					{[READING_STATUS_LABEL[readingStatus], finished].filter(Boolean).join(" · ")}
				</span>
			</div>
			<h3 className="mt-3 mb-2 font-display text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.08] font-extrabold tracking-[-0.045em] text-balance">
				{title}
			</h3>
			<p className="line-clamp-2 max-w-[52ch] text-muted-foreground">{description}</p>
		</Link>
	);
};

export type { BookCardProps };
export { BookCard };
