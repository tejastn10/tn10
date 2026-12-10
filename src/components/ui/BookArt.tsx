import type { FC } from "react";

import { READING_STATUS_RIBBON, type ReadingStatus } from "@/constants/book";
import { type BookBinding, getShelf, getShelfTitle, shortAuthor } from "@/utils/cover";
import { cx } from "@/utils/tailwind";

type BookArtProps = {
	slug: string;
	title: string;
	author?: string;
	/** Hangs a bookmark ribbon from the pages, toned by status */
	status?: ReadingStatus;
};

const PAGE_EDGES =
	"bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,hsl(var(--border))_2px,hsl(var(--border))_3px)]";

const BINDINGS: Record<BookBinding, string> = {
	rule: "h-px w-6 bg-current opacity-60",
	frame: "absolute inset-[8%] rounded-[2px] border border-current opacity-30",
	band: "absolute inset-x-0 top-[24%] h-[13%] bg-current opacity-15",
	block: "size-2.5 bg-current",
};

// ? A book stood on a cover panel (the /books cards and book-notes covers): a hardcover with a
// ? banded spine and page edges, its short title and author on the front, and a bookmark ribbon
// ? for its status. Each is bound its own way, seeded by the book, and swings open on hover.
const BookArt: FC<BookArtProps> = ({ slug, title, author, status }) => {
	const { tilt, binding, paperBoards } = getShelf({ slug, title });

	return (
		<span
			aria-hidden="true"
			className="vis relative block aspect-[5/7] h-[74%] [perspective:900px]"
			style={{ rotate: `${tilt}deg` }}
		>
			<span
				className={cx(
					"absolute top-1.5 -right-2 -bottom-1.5 left-3 rounded-r-md border border-border bg-background",
					PAGE_EDGES
				)}
			/>
			{status && (
				<span
					className={cx(
						"absolute right-[24%] -bottom-6 h-9 w-2.5 transition-transform duration-500 ease-out-expo [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-5px),0_100%)] group-hover:translate-y-1.5",
						READING_STATUS_RIBBON[status]
					)}
				/>
			)}
			<span
				className={cx(
					"absolute inset-0 flex origin-left overflow-hidden rounded-l-sm rounded-r-md shadow-[0_14px_30px_rgb(0_0_0/0.18)] transition-transform duration-700 ease-out-expo group-hover:[transform:rotateY(-18deg)]",
					paperBoards
						? "border border-foreground/25 bg-background text-foreground"
						: "bg-foreground text-background"
				)}
			>
				<span className="relative w-3 shrink-0 border-r border-current/25">
					{["top-2", "top-3", "bottom-2", "bottom-3"].map((band) => (
						<span
							key={band}
							className={cx("absolute inset-x-0 h-px bg-current opacity-35", band)}
						/>
					))}
				</span>
				<span className="relative flex min-w-0 flex-1 flex-col p-[clamp(0.6rem,1.3vw,0.85rem)]">
					<span className={BINDINGS[binding]} />
					<b className="relative mt-auto line-clamp-5 font-display text-[clamp(0.9rem,1.55vw,1.15rem)] leading-[1.04] font-extrabold tracking-[-0.04em] text-balance">
						{getShelfTitle(title, true)}
					</b>
					{author && (
						<span className="relative mt-2 truncate text-[0.62rem] leading-none opacity-70">
							{shortAuthor(author)}
						</span>
					)}
				</span>
			</span>
		</span>
	);
};

export { BookArt };
