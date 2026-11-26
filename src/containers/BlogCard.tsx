import Link from "next/link";
import type { FC } from "react";
import { EmojiText } from "@/components/ui/EmojiText";
import { READING_STATUS_LABEL, type ReadingStatus } from "@/constants/book";
import { getIssueNumber } from "@/utils/blog";
import { formatDate } from "@/utils/date";

type BlogCardProps = {
	slug: string;
	title: string;
	description: string;
	publishedAt: string;
	readingTime: number;
	readingStatus?: ReadingStatus;
};

// ? A zine issue: masthead with the issue number over a double rule, and the number again as a
// ? faint watermark; the title gets underlined and "Read" slides in on hover
const BlogCard: FC<BlogCardProps> = ({
	slug,
	title,
	description,
	publishedAt,
	readingTime,
	readingStatus,
}) => {
	const formattedDate = formatDate(publishedAt, true);
	const issue = getIssueNumber(slug);

	return (
		<Link
			href={`/blog/${slug}`}
			className="group relative flex h-full flex-col overflow-hidden border border-border bg-card p-5 transition-colors duration-300 hover:border-foreground/40"
		>
			{issue && (
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -right-1 -bottom-4 select-none text-7xl font-bold leading-none text-foreground/[0.05] transition-colors duration-300 group-hover:text-foreground/[0.09]"
				>
					{issue}
				</span>
			)}

			<div className="flex items-baseline justify-between gap-3 border-b-[3px] border-double border-border pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
				<span>{issue ? `Issue № ${issue}` : "Article"}</span>
				<span>{formattedDate}</span>
			</div>

			<h3 className="relative mt-4 text-base font-semibold leading-snug tracking-tight">
				<EmojiText text={title} />
				<span
					aria-hidden="true"
					className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-500 ease-out group-hover:w-full"
				/>
			</h3>

			<p className="relative mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">
				{description}
			</p>

			<div className="relative mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
				<span className="flex items-center gap-3">
					{readingTime} min read
					{readingStatus && (
						<span className="border border-border px-1.5 py-0.5">
							{READING_STATUS_LABEL[readingStatus]}
						</span>
					)}
				</span>
				<span className="-translate-x-1 text-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 touch:translate-x-0 touch:opacity-100">
					Read →
				</span>
			</div>
		</Link>
	);
};

export { BlogCard };
