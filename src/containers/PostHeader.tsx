import type { ElementType, FC } from "react";
import { BlurFade } from "@/components/animated/BlurFade";
import { BoxReveal } from "@/components/animated/BoxReveal";
import { Icons } from "@/components/icons/Icons";
import { EmojiText } from "@/components/ui/EmojiText";
import { READING_STATUS_LABEL, type ReadingStatus } from "@/constants/book";
import { BLUR_FADE_DELAY, BOX_REVEAL_DURATION } from "@/constants/ui";
import { formatPart, type PostKind } from "@/utils/blog";
import { cx } from "@/utils/tailwind";

type PostHeaderProps = {
	kind: PostKind;
	title: string;
	Icon: ElementType;
	date: string;
	readingTime: number;
	about?: string;
	issue?: string;
	author?: string;
	readingStatus?: ReadingStatus;
	part?: number;
};

const meta = "font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground";

// ? Plain <h1> with the title as its only text: Medium's importer and the metadata read this
const Title: FC<{ title: string; className?: string }> = ({ title, className }) => (
	<BoxReveal duration={BOX_REVEAL_DURATION}>
		<h1 className={cx("title max-w-[650px] text-4xl font-bold tracking-tighter", className)}>
			<EmojiText text={title} />
		</h1>
	</BoxReveal>
);

// ? Article: a zine issue, matching BlogCard
const ArticleHeader: FC<PostHeaderProps> = ({
	title,
	Icon,
	date,
	readingTime,
	about,
	issue,
	author,
}) => (
	<header className="relative isolate mt-4 mb-6 sm:mt-0">
		{issue && (
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -top-6 right-0 -z-10 select-none text-[9rem] font-bold leading-none text-foreground/[0.04]"
			>
				{issue}
			</span>
		)}

		<BlurFade delay={BLUR_FADE_DELAY}>
			<div
				className={cx(
					meta,
					"flex items-baseline justify-between gap-3 border-b-[3px] border-double border-border pb-2"
				)}
			>
				<span className="flex min-w-0 items-center gap-1.5">
					<Icon className="size-3 shrink-0" />
					<span className="truncate">
						{issue ? `Issue № ${issue}` : "Article"}
						{about && ` · ${about}`}
					</span>
				</span>
				<span className="shrink-0">{date}</span>
			</div>
		</BlurFade>

		<BlurFade delay={BLUR_FADE_DELAY * 2}>
			<Title title={title} className="mt-6" />
		</BlurFade>

		<BlurFade delay={BLUR_FADE_DELAY * 3}>
			<div
				className={cx(meta, "mt-6 flex items-center justify-between border-y border-border py-3")}
			>
				<span className="inline-flex items-center gap-2">
					{Icons.reader()} {readingTime} min read
				</span>
				{author && <span>by {author}</span>}
			</div>
		</BlurFade>
	</header>
);

// ? Book notes: a folder with a tab and a hatched spine, matching NoteCard
const NoteHeader: FC<PostHeaderProps> = ({
	title,
	date,
	readingTime,
	author,
	readingStatus,
	part,
}) => (
	<BlurFade delay={BLUR_FADE_DELAY}>
		<header className="relative mt-4 mb-6 pt-[25px] sm:mt-0">
			<span
				className={cx(
					meta,
					"absolute top-0 left-0 z-10 flex h-[26px] items-center gap-1.5 border border-b-0 border-border bg-card px-3"
				)}
			>
				<Icons.note className="size-3" /> Notes · Book
			</span>

			<div className="flex border border-border bg-card">
				<span
					aria-hidden="true"
					className="w-3 shrink-0 border-r border-border bg-[repeating-linear-gradient(135deg,hsl(var(--border))_0,hsl(var(--border))_1px,transparent_1px,transparent_6px)]"
				/>
				<div className="flex-1 p-6">
					<Title title={title} />
					{author && (
						<p className="mt-2 font-mono text-xs tracking-wide text-muted-foreground">
							by {author}
						</p>
					)}

					<div
						className={cx(
							meta,
							"mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-3"
						)}
					>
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
						<span>
							{date} · {readingTime} min read
						</span>
					</div>
				</div>
			</div>
		</header>
	</BlurFade>
);

// ? Research papers: a stapled sheet with a folded corner and a stamp, matching NoteCard
const PaperHeader: FC<PostHeaderProps> = ({
	title,
	date,
	readingTime,
	author,
	readingStatus,
	part,
}) => (
	<BlurFade delay={BLUR_FADE_DELAY}>
		<header className="relative isolate mt-4 mb-8 sm:mt-0">
			{/* Pages underneath */}
			<span
				aria-hidden="true"
				className="absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 rotate-[0.6deg] border border-border bg-card"
			/>

			<div className="relative border border-border bg-card bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,hsl(var(--border)/0.3)_27px,hsl(var(--border)/0.3)_28px)] p-6 pl-8 [clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,0_100%)]">
				<span
					aria-hidden="true"
					className="absolute top-0 right-0 size-7 border-b border-l border-border bg-muted [clip-path:polygon(0_0,0_100%,100%_100%)]"
				/>
				<span
					aria-hidden="true"
					className="absolute top-3 left-3 h-0.5 w-4 -rotate-[35deg] bg-muted-foreground/70"
				/>

				<p className={cx(meta, "flex items-center gap-1.5")}>
					<Icons.paper className="size-3" /> Research Paper
					{part && <span className="text-muted-foreground/60">· {formatPart(part)}</span>}
				</p>

				<Title title={title} className="mt-4" />
				{author && <p className="mt-2 text-sm italic text-muted-foreground">{author}</p>}

				<div className="mt-6 flex items-end justify-between gap-3">
					<span className={meta}>
						{date} · {readingTime} min read
					</span>
					{readingStatus && (
						<span
							className={cx(
								"-rotate-6 border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em]",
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
		</header>
	</BlurFade>
);

// ? Rendered outside <article>: the post body, which Medium imports, is untouched
const PostHeader: FC<PostHeaderProps> = (props) => {
	if (props.kind === "note") return <NoteHeader {...props} />;
	if (props.kind === "paper") return <PaperHeader {...props} />;
	return <ArticleHeader {...props} />;
};

export { PostHeader, type PostHeaderProps };
