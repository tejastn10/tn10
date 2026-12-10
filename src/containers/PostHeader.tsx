import type { ElementType, FC } from "react";
import { BlurFade } from "@/components/animated/BlurFade";
import { Icons } from "@/components/icons/Icons";
import { EmojiText } from "@/components/ui/EmojiText";
import { StatusPill } from "@/components/ui/StatusPill";
import { READING_STATUS_LABEL, type ReadingStatus } from "@/constants/book";
import { BLUR_FADE_DELAY } from "@/constants/ui";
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

const meta = "label";

// ? Plain <h1> with the title as its only text: Medium's importer and the metadata read this
const Title: FC<{ title: string; className?: string }> = ({ title, className }) => (
	<h1
		className={cx(
			"title display max-w-[18ch] text-[clamp(2.4rem,6.4vw,4.75rem)] leading-[0.98] tracking-[-0.06em]",
			className
		)}
	>
		<EmojiText text={title} />
	</h1>
);

// ? Article: a zine issue
const ArticleHeader: FC<PostHeaderProps> = ({
	title,
	Icon,
	date,
	readingTime,
	about,
	issue,
	author,
}) => (
	<header className="relative isolate pt-[clamp(1rem,3vw,2.5rem)] pb-8">
		{issue && (
			<span
				aria-hidden="true"
				className="pointer-events-none absolute top-0 right-0 -z-10 select-none font-display text-[clamp(7rem,20vw,13rem)] leading-none font-extrabold tracking-[-0.08em] text-foreground/[0.05]"
			>
				{issue}
			</span>
		)}

		<BlurFade delay={BLUR_FADE_DELAY}>
			<div
				className={cx(
					meta,
					"flex items-baseline justify-between gap-3 border-t border-border pt-3"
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
			<Title title={title} className="mt-[clamp(1.5rem,4vw,2.75rem)]" />
		</BlurFade>

		<BlurFade delay={BLUR_FADE_DELAY * 3}>
			<div
				className={cx(meta, "mt-8 flex items-center justify-between border-y border-border py-3.5")}
			>
				<span className="inline-flex items-center gap-2">
					{Icons.reader()} {readingTime} min read
				</span>
				{author && <span>by {author}</span>}
			</div>
		</BlurFade>
	</header>
);

// ? Book notes: a folder with a tab and a ruled sheet behind it
const NoteHeader: FC<PostHeaderProps> = ({
	title,
	date,
	readingTime,
	author,
	readingStatus,
	part,
}) => (
	<BlurFade delay={BLUR_FADE_DELAY} inView={false}>
		<header className="relative mt-[clamp(1rem,3vw,2.5rem)] mb-10 pt-8">
			<span className="label absolute top-0 left-0 z-20 flex h-9 items-center gap-2 rounded-t-xl border border-b-0 border-border bg-card px-4">
				<span aria-hidden="true" className="size-1.5 bg-current" />
				Book notes
				{part && <span className="text-muted-foreground/70">· {formatPart(part)}</span>}
			</span>
			<span
				aria-hidden="true"
				className="absolute top-3 right-6 left-1/2 z-0 h-20 rounded-t-lg border border-border bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_7px,hsl(var(--border))_7px,hsl(var(--border))_8px)] bg-[position:0_12px]"
			/>

			<div className="relative z-10 rounded-card rounded-tl-none border border-border bg-card p-[clamp(1.4rem,4vw,2.75rem)]">
				{author && <p className={meta}>{author}</p>}
				<Title title={title} className="mt-3" />

				<div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-4">
					<StatusPill status={readingStatus} />
					<span className={meta}>
						{date} · {readingTime} min read
					</span>
				</div>
			</div>
		</header>
	</BlurFade>
);

// ? Research papers: a stapled sheet with a folded corner over loose pages
const PaperHeader: FC<PostHeaderProps> = ({
	title,
	date,
	readingTime,
	author,
	readingStatus,
	part,
}) => (
	<BlurFade delay={BLUR_FADE_DELAY} inView={false}>
		<header className="relative isolate mt-[clamp(1rem,3vw,2.5rem)] mb-12">
			<span
				aria-hidden="true"
				className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rotate-[1deg] rounded-card border border-border bg-tone"
			/>
			<span
				aria-hidden="true"
				className="absolute inset-0 -z-10 translate-x-1 translate-y-1 -rotate-[0.5deg] rounded-card border border-border bg-card"
			/>

			<div className="relative rounded-card border border-border bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,hsl(var(--border)/0.45)_31px,hsl(var(--border)/0.45)_32px)] p-[clamp(1.4rem,4vw,2.75rem)] pl-[clamp(2rem,5vw,3.25rem)] [clip-path:polygon(0_0,calc(100%-34px)_0,100%_34px,100%_100%,0_100%)]">
				<span
					aria-hidden="true"
					className="absolute top-0 right-0 size-[34px] rounded-bl-md bg-tone [clip-path:polygon(0_0,0_100%,100%_100%)]"
				/>
				<span
					aria-hidden="true"
					className="absolute top-4 left-4 h-[3px] w-6 -rotate-[35deg] rounded-full bg-muted-foreground/70"
				/>

				<p className={meta}>
					Research paper
					{part && <span className="text-muted-foreground/70"> · {formatPart(part)}</span>}
				</p>
				<Title title={title} className="mt-4" />
				{author && <p className="mt-3 italic text-muted-foreground">{author}</p>}

				<div className="mt-8 flex items-end justify-between gap-3">
					<span className={meta}>
						{date} · {readingTime} min read
					</span>
					{readingStatus && (
						<span
							className={cx(
								"-rotate-6 rounded-md border-2 px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] uppercase",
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

export { PostHeader };
