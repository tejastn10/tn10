import Link from "next/link";
import type { CSSProperties, FC } from "react";

import { Arrow } from "@/components/icons/Arrow";
import { getLogo } from "@/components/icons/Icons";
import { BookArt } from "@/components/ui/BookArt";
import { EmojiText } from "@/components/ui/EmojiText";
import { READING_STATUS_LABEL } from "@/constants/book";
import { isNoteOrPaper, type PostSummary } from "@/utils/blog";
import {
	type CoverStyle,
	getBars,
	getCoverLabel,
	getCoverVariant,
	getDots,
	getGraph,
	getMaze,
	getRings,
	getSheet,
	getShelf,
	getShelfTitle,
	getSpiral,
	getStack,
	getWaves,
	type PaperLine,
	shortAuthor,
} from "@/utils/cover";
import { formatDate } from "@/utils/date";
import { cx } from "@/utils/tailwind";

// ? Article covers are generated from the post itself: one of eight marks, laid out in one of four
// ? compositions, on paper or ink, and drawn from the post's own seed, so no two match and a new
// ? post gets one without anything being drawn. The share image (/og/<slug>) draws the same
// ? cover from the same helpers in utils/cover. Notes and papers get the book or the paper itself.

type CoverProps = {
	post: PostSummary;
	/** Fill the parent box (contact sheet, plate) instead of the mark's own size */
	fit?: boolean;
};

const SQUARE = "size-[clamp(10rem,19vw,14rem)]";
const WIDE = "w-[clamp(14rem,30vw,20rem)]";
const sized = (fit: boolean | undefined, size: string): string =>
	fit ? "block size-full" : cx("vis", size);

// ? A maze grown from the pixel square at the centre, like a circuit; the bold route to its far
// ? corner draws itself again on hover
const MazeCover: FC<CoverProps> = ({ post, fit }) => {
	const { wires, route, end } = getMaze(post);

	return (
		<svg viewBox="0 0 200 200" aria-hidden="true" className={sized(fit, SQUARE)}>
			<path
				d={wires}
				fill="none"
				strokeWidth="1.6"
				strokeLinecap="round"
				className="stroke-foreground opacity-40 transition-opacity duration-500 group-hover:opacity-60"
			/>
			<path
				d={route}
				pathLength={1}
				fill="none"
				strokeWidth="2.4"
				strokeLinecap="square"
				strokeLinejoin="miter"
				className="stroke-foreground [stroke-dasharray:1] group-hover:animate-[cover-draw_1.2s_var(--ease-out-expo)]"
			/>
			<rect x="93" y="93" width="14" height="14" className="fill-foreground" />
			<circle
				cx={end.x}
				cy={end.y}
				r="5"
				strokeWidth="2.4"
				className="fill-background stroke-foreground"
			/>
		</svg>
	);
};

// ? Contour lines, like a map of a small hill; the pixel square rides the bold middle line and the
// ? lines drift apart on hover
const WavesCover: FC<CoverProps> = ({ post, fit }) => {
	const { waves, square } = getWaves(post);

	return (
		<svg viewBox="0 0 240 160" aria-hidden="true" className={sized(fit, WIDE)}>
			{waves.map(({ d, bold, drift }) => (
				<g
					key={d}
					className="transition-[translate] duration-[1.4s] ease-out-expo group-hover:[translate:var(--drift)_0]"
					style={{ "--drift": `${drift}px` } as CSSProperties}
				>
					<path
						d={d}
						fill="none"
						strokeWidth={bold ? 2.6 : 1.2}
						strokeLinejoin="round"
						className={cx("stroke-foreground", !bold && "opacity-45")}
					/>
					{bold && (
						<rect
							x={square.x - 6}
							y={square.y - 6}
							width="12"
							height="12"
							className="fill-foreground"
						/>
					)}
				</g>
			))}
		</svg>
	);
};

// ? Concentric rings around the pixel square; on hover they turn, alternate rings in opposite
// ? directions
const RingsCover: FC<CoverProps> = ({ post, fit }) => (
	<svg viewBox="0 0 200 200" aria-hidden="true" className={sized(fit, SQUARE)}>
		{getRings(post).map(({ r, dash, start, turn, faint }) => (
			<circle
				key={r}
				cx="100"
				cy="100"
				r={r}
				fill="none"
				strokeWidth={faint ? 1 : 1.6}
				strokeDasharray={dash}
				className={cx(
					"origin-center stroke-foreground transition-[rotate] duration-[1.4s] ease-out-expo [transform-box:fill-box] [rotate:var(--a)] group-hover:[rotate:var(--b)]",
					faint && "opacity-40"
				)}
				style={{ "--a": `${start}deg`, "--b": `${start + turn}deg` } as CSSProperties}
			/>
		))}
		<rect x="94" y="94" width="12" height="12" className="fill-foreground" />
	</svg>
);

// ? A level meter: bars from a seeded random walk, the pixel square on the tallest; on hover they
// ? swell one after another
const BarsCover: FC<CoverProps> = ({ post, fit }) => {
	const { bars, square } = getBars(post);

	return (
		<svg viewBox="0 0 240 160" aria-hidden="true" className={sized(fit, WIDE)}>
			<line
				x1="0"
				y1="150.5"
				x2="240"
				y2="150.5"
				strokeWidth="1"
				className="stroke-foreground opacity-40"
			/>
			{bars.map(({ x, height, peak }, index) => (
				<rect
					key={x}
					x={x}
					y={150 - height}
					width="10"
					height={height}
					className={cx(
						"origin-bottom fill-foreground transition-transform duration-700 ease-out-expo [transform-box:fill-box] group-hover:scale-y-110",
						!peak && "opacity-55"
					)}
					style={{ transitionDelay: `${index * 30}ms` }}
				/>
			))}
			<rect
				x={square.x - 5}
				y={square.y}
				width="10"
				height="10"
				className="fill-foreground transition-transform duration-700 ease-out-expo group-hover:-translate-y-3"
			/>
		</svg>
	);
};

// ? An Archimedean spiral out from the centre, ending in the pixel square; it turns on hover
const SpiralCover: FC<CoverProps> = ({ post, fit }) => {
	const { d, end } = getSpiral(post);

	return (
		<svg viewBox="0 0 200 200" aria-hidden="true" className={sized(fit, SQUARE)}>
			<g className="origin-center transition-[rotate] duration-[1.6s] ease-out-expo [transform-box:view-box] group-hover:rotate-[50deg]">
				<path
					d={d}
					fill="none"
					strokeWidth="1.8"
					strokeLinecap="round"
					className="stroke-foreground"
				/>
				<rect x={end.x - 6} y={end.y - 6} width="12" height="12" className="fill-foreground" />
			</g>
			<circle cx="100" cy="100" r="3" className="fill-foreground" />
		</svg>
	);
};

// ? A small network: nodes wired to the pixel-square hub and some to each other; the wires ink in
// ? on hover
const GraphCover: FC<CoverProps> = ({ post, fit }) => {
	const { nodes, edges } = getGraph(post);

	return (
		<svg viewBox="0 0 200 200" aria-hidden="true" className={sized(fit, SQUARE)}>
			<path
				d={edges}
				fill="none"
				strokeWidth="1.4"
				className="stroke-foreground opacity-45 transition-opacity duration-500 group-hover:opacity-90"
			/>
			{nodes.map(({ x, y, filled }) => (
				<circle
					key={`${x}-${y}`}
					cx={x}
					cy={y}
					r="6"
					strokeWidth="2"
					className={cx("stroke-foreground", filled ? "fill-foreground" : "fill-background")}
				/>
			))}
			<rect x="92" y="92" width="16" height="16" className="fill-foreground" />
		</svg>
	);
};

// ? Five layers, each shifted its own way, the top one inked with the pixel square on it; they
// ? fan apart on hover
const StackCover: FC<CoverProps> = ({ post, fit }) => {
	const { layers, square } = getStack(post);

	return (
		<svg viewBox="0 0 240 160" aria-hidden="true" className={sized(fit, WIDE)}>
			{[...layers].reverse().map(({ x, y, width, top, spread }) => (
				<g
					key={y}
					className="transition-[translate] duration-700 ease-out-expo group-hover:[translate:0_var(--spread)]"
					style={{ "--spread": `${spread}px` } as CSSProperties}
				>
					<rect
						x={x}
						y={y}
						width={width}
						height="18"
						rx="4"
						strokeWidth="1.6"
						className={cx("stroke-foreground", top ? "fill-foreground" : "fill-background")}
					/>
					{top && (
						<rect x={square.x} y={square.y} width="8" height="8" className="fill-background" />
					)}
				</g>
			))}
		</svg>
	);
};

// ? A dot matrix with one inked dot per minute of reading, scattered by the post's seed
const DotMatrix: FC<CoverProps> = ({ post, fit }) => (
	<svg
		viewBox="0 0 144 90"
		aria-hidden="true"
		className={sized(fit, "w-[clamp(12rem,24vw,17rem)]")}
	>
		{getDots(post).map((inked, index) => (
			<circle
				key={index}
				cx={9 + (index % 8) * 18}
				cy={9 + Math.floor(index / 8) * 18}
				r="6"
				className={cx(
					"origin-center fill-foreground transition-transform duration-500 ease-out-expo [transform-box:fill-box]",
					inked ? "group-hover:scale-125" : "opacity-[0.14]"
				)}
				style={inked ? { transitionDelay: `${index * 15}ms` } : undefined}
			/>
		))}
	</svg>
);

const COVERS: Record<CoverStyle, FC<CoverProps>> = {
	maze: MazeCover,
	waves: WavesCover,
	bars: BarsCover,
	spiral: SpiralCover,
	graph: GraphCover,
	stack: StackCover,
	dots: DotMatrix,
	rings: RingsCover,
};

// ? The post's mark laid out in its composition (see getCoverVariant)
const CoverArt: FC<{ post: PostSummary }> = ({ post }) => {
	const { style, composition, shift } = getCoverVariant(post);
	const Mark = COVERS[style];

	if (composition === "bleed") {
		return (
			<span
				aria-hidden="true"
				className="absolute inset-0 grid place-items-center"
				style={{ transform: `translate(${shift.x}%, ${shift.y}%) scale(2.1)` }}
			>
				<Mark post={post} />
			</span>
		);
	}

	if (composition === "sheet") {
		return (
			<span
				aria-hidden="true"
				className="vis grid w-[min(74%,26rem)] grid-cols-3 gap-[clamp(0.6rem,2vw,1.25rem)]"
			>
				{getSheet(post).map(({ post: variant, picked }) => (
					<span
						key={variant.slug}
						className={cx(
							"grid aspect-[4/3] place-items-center transition-opacity duration-500",
							!picked && "opacity-35 group-hover:opacity-60"
						)}
					>
						<Mark post={variant} fit />
					</span>
				))}
			</span>
		);
	}

	if (composition === "plate") {
		return (
			<span
				aria-hidden="true"
				className="vis relative grid size-[clamp(9.5rem,17.5vw,13.5rem)] border border-foreground/35"
			>
				{CROP_MARKS.map((corner) => (
					<span key={corner} className={cx("absolute size-3 border-foreground", corner)} />
				))}
				<span className="absolute inset-[10%]">
					<Mark post={post} fit />
				</span>
			</span>
		);
	}

	return <Mark post={post} />;
};

const CROP_MARKS = [
	"-top-2 -left-2 border-t border-l",
	"-top-2 -right-2 border-t border-r",
	"-bottom-2 -left-2 border-b border-l",
	"-right-2 -bottom-2 border-r border-b",
];

// ─── Shelf covers ────────────────────────────────────────────────────────────

const PaperText: FC<{ lines: PaperLine[] }> = ({ lines }) => (
	<span className="grid content-start gap-[5px]">
		{lines.map((line, index) =>
			line.kind === "figure" ? (
				<span
					key={index}
					className="my-0.5 grid h-9 place-items-center border border-foreground/30"
				>
					<span className="size-1.5 bg-foreground/60" />
				</span>
			) : (
				<span
					key={index}
					className="h-[3px] rounded-full bg-foreground/20"
					style={{ width: line.kind === "line" ? `${line.width}%` : 0 }}
				/>
			)
		)}
	</span>
);

// ? Research papers: the paper's first page, title, authors, abstract and two columns, rising
// ? out of the bottom of the panel; it lifts on hover
const PaperCover: FC<{ post: PostSummary }> = ({ post }) => {
	const { tilt, abstract, columns } = getShelf(post);

	return (
		<span
			aria-hidden="true"
			className="absolute top-[17%] left-1/2 block w-[min(56%,17rem)] -translate-x-1/2 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2"
			style={{ rotate: `${tilt}deg` }}
		>
			<span className="grid aspect-[17/22] content-start gap-2.5 rounded-[3px] border border-border bg-background p-[9%] shadow-[0_14px_30px_rgb(0_0_0/0.12)]">
				<b className="line-clamp-3 text-center font-display text-[clamp(0.7rem,1.2vw,0.88rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance">
					{getShelfTitle(post.title)}
				</b>
				{post.author && (
					<span className="truncate text-center text-[0.55rem] leading-none text-muted-foreground">
						{shortAuthor(post.author)}
					</span>
				)}
				<span className="mt-1 grid gap-[5px] px-[8%]">
					<span className="mb-0.5 justify-self-center font-mono text-[0.45rem] tracking-[0.12em] uppercase">
						Abstract
					</span>
					<PaperText
						lines={abstract.map((width) => ({ kind: "line", width }) satisfies PaperLine)}
					/>
				</span>
				<span className="mt-1 grid grid-cols-2 gap-3">
					{columns.map((lines, index) => (
						<PaperText key={index} lines={lines} />
					))}
				</span>
			</span>
		</span>
	);
};

type PostCoverProps = {
	post: PostSummary;
	/** Position in its grid: alternates the paper tone like a checkerboard */
	index: number;
};

// ? A post as a card: its cover, then the meta line, the title and the pitch
const PostCover: FC<PostCoverProps> = ({ post, index }) => {
	const Logo = getLogo(post.about ?? "");
	const shelf = isNoteOrPaper(post.slug);
	const ink = !shelf && getCoverVariant(post).ink;
	const byline = [
		post.author ?? post.about,
		post.readingStatus && READING_STATUS_LABEL[post.readingStatus],
	]
		.filter(Boolean)
		.join(" · ");

	return (
		<Link href={`/blog/${post.slug}`} className="group block">
			<div
				className={cx(
					"preview cover",
					ink ? "ink" : (index % 4 === 1 || index % 4 === 2) && "tone"
				)}
			>
				<span className="label absolute top-4 left-4.5 z-10">{getCoverLabel(post)}</span>
				{/* A solid chip, so the topic icon reads on any panel in either theme */}
				<span className="absolute top-3.5 right-3.5 z-10 grid size-9 place-items-center rounded-lg bg-foreground text-background">
					<Logo className="size-[1.15rem]" aria-hidden="true" />
				</span>

				{!shelf ? (
					<CoverArt post={post} />
				) : post.slug.startsWith("papers/") ? (
					<PaperCover post={post} />
				) : (
					<BookArt
						slug={post.slug}
						title={post.title}
						author={post.author}
						status={post.readingStatus}
					/>
				)}

				<span className="circle follow absolute right-3.5 bottom-3.5 z-10 border-foreground!">
					<Arrow />
				</span>
			</div>

			<div className="label mt-4 flex justify-between gap-3 border-t border-border pt-3">
				<span className="truncate">{byline}</span>
				<span className="shrink-0">
					{formatDate(post.publishedAt, true)} · {post.readingTime} min
				</span>
			</div>
			<h3 className="mt-3 mb-2 font-display text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.08] font-extrabold tracking-[-0.045em] text-balance">
				<EmojiText text={post.title} />
			</h3>
			{post.description && (
				<p className="line-clamp-2 max-w-[52ch] text-muted-foreground">{post.description}</p>
			)}
		</Link>
	);
};

export { PostCover };
