import Link from "next/link";
import type { FC } from "react";
import { Icons } from "@/components/icons/Icons";
import { EmojiText } from "@/components/ui/EmojiText";
import { READING_STATUS_LABEL } from "@/constants/book";
import { formatPart, getPostKind, type PostSummary } from "@/utils/blog";
import { formatDate } from "@/utils/date";
import { cx } from "@/utils/tailwind";

type NoteCardProps = Pick<
	PostSummary,
	"slug" | "title" | "description" | "author" | "readingStatus" | "publishedAt" | "part"
>;

// ? Book notes: a folder with a tab, a hatched spine and a sheet that slides out on hover
const FolderCard: FC<NoteCardProps> = ({
	slug,
	title,
	description,
	author,
	readingStatus,
	publishedAt,
	part,
}) => (
	<Link href={`/blog/${slug}`} className="group relative flex h-full flex-col pt-6">
		<span className="absolute top-0 left-0 z-20 flex h-[25px] items-center gap-1.5 border border-b-0 border-border bg-card px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:text-foreground">
			<Icons.note className="size-3" /> Notes · Book
		</span>

		<span
			aria-hidden="true"
			className="absolute top-6 right-4 left-36 z-0 h-10 border border-border bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_5px,hsl(var(--border))_5px,hsl(var(--border))_6px)] bg-[length:100%_6px] bg-[position:0_8px] bg-no-repeat transition-transform duration-300 ease-out group-hover:-translate-y-3"
		/>

		<div className="relative z-10 flex flex-1 border border-border bg-card transition-colors duration-300 group-hover:bg-muted">
			<span
				aria-hidden="true"
				className="w-2.5 shrink-0 border-r border-border bg-[repeating-linear-gradient(135deg,hsl(var(--border))_0,hsl(var(--border))_1px,transparent_1px,transparent_6px)]"
			/>

			<div className="flex flex-1 flex-col p-4">
				<h3 className="text-sm font-bold leading-snug tracking-tight">
					<EmojiText text={title} />
				</h3>
				{author && (
					<p className="mt-1 font-mono text-xs tracking-wide text-muted-foreground">by {author}</p>
				)}

				<p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">
					{description}
				</p>

				<div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-border pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
					<span className="flex items-center gap-3">
						{readingStatus && (
							<span
								className={cx(
									"border px-1.5 py-0.5",
									readingStatus === "completed"
										? "border-foreground text-foreground"
										: "border-border"
								)}
							>
								{READING_STATUS_LABEL[readingStatus]}
							</span>
						)}
						{formatPart(part)}
					</span>
					{publishedAt && <span>{formatDate(publishedAt, true)}</span>}
				</div>
			</div>
		</div>
	</Link>
);

// ? Research papers: a stapled sheet with a folded corner, an abstract and a rubber stamp
const PaperCard: FC<NoteCardProps> = ({
	slug,
	title,
	description,
	author,
	readingStatus,
	publishedAt,
	part,
}) => (
	<Link href={`/blog/${slug}`} className="group relative flex h-full flex-col pt-6">
		{/* Pages underneath, fanning out on hover */}
		<span
			aria-hidden="true"
			className="absolute inset-x-0 top-6 bottom-0 border border-border bg-card transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:rotate-[2.5deg]"
		/>
		<span
			aria-hidden="true"
			className="absolute inset-x-0 top-6 bottom-0 border border-border bg-card transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:-rotate-[1.5deg]"
		/>

		<div className="relative z-10 flex flex-1 flex-col border border-border bg-card bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_23px,hsl(var(--border)/0.3)_23px,hsl(var(--border)/0.3)_24px)] p-5 transition-transform duration-300 ease-out [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)] group-hover:-translate-y-1">
			{/* Folded corner */}
			<span
				aria-hidden="true"
				className="absolute top-0 right-0 size-5 border-b border-l border-border bg-muted [clip-path:polygon(0_0,0_100%,100%_100%)]"
			/>
			{/* Staple */}
			<span
				aria-hidden="true"
				className="absolute top-2.5 left-2.5 h-0.5 w-3.5 -rotate-[35deg] bg-muted-foreground/70"
			/>

			<p className="flex items-center gap-1.5 pl-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
				<Icons.paper className="size-3" /> Research Paper
				{part && <span className="text-muted-foreground/60">· {formatPart(part)}</span>}
			</p>

			<h3 className="mt-3 text-sm font-bold leading-snug tracking-tight">
				<EmojiText text={title} />
			</h3>
			{author && (
				<p className="mt-1 line-clamp-1 text-[11px] italic text-muted-foreground">{author}</p>
			)}

			<p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">
				<span className="font-bold text-foreground">Abstract — </span>
				{description}
			</p>

			<div className="mt-4 flex items-end justify-between gap-3">
				{publishedAt && (
					<span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
						{formatDate(publishedAt, true)}
					</span>
				)}
				{readingStatus && (
					<span
						className={cx(
							"ml-auto -rotate-6 border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] transition-transform duration-300 group-hover:-rotate-3",
							readingStatus === "completed"
								? "border-foreground text-foreground"
								: "border-muted-foreground/60 text-muted-foreground"
						)}
					>
						{READING_STATUS_LABEL[readingStatus]}
					</span>
				)}
			</div>
		</div>
	</Link>
);

// ? The folder or the paper sheet, picked from where the post lives (blog/notes/, blog/papers/)
const NoteCard: FC<NoteCardProps> = (props) =>
	getPostKind(props.slug) === "paper" ? <PaperCard {...props} /> : <FolderCard {...props} />;

export type { NoteCardProps };
export { NoteCard };
