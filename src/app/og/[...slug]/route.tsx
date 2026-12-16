import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";

import { LOGO_10, LOGO_TN } from "@/components/icons/logo-paths";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { getPostKind, type PostSummary, toPostSummary } from "@/utils/blog";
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
	getSpiral,
	getStack,
	getWaves,
	stripEmoji,
} from "@/utils/cover";
import { formatDate } from "@/utils/date";

// ? The share image for one post (Twitter, LinkedIn, Slack…): the title on the left and the same
// ? generated cover as its card on the site on the right. Prerendered for every post at build.

const PAPER = "#f3efe8";
const INK = "#23231f";
const CARD = "#e8e3d9";
const MUTE = "#5f5d58";

const SANS = "Geist";
const MONO = "Geist Mono";

const FONT_DIR = path.join(process.cwd(), "node_modules/geist/dist/fonts");

const loadFonts = () =>
	Promise.all([
		readFile(path.join(FONT_DIR, "geist-sans/Geist-Bold.ttf")),
		readFile(path.join(FONT_DIR, "geist-sans/Geist-Medium.ttf")),
		readFile(path.join(FONT_DIR, "geist-mono/GeistMono-Regular.ttf")),
	]).then(([bold, medium, mono]) => [
		{ name: SANS, data: bold, weight: 700 as const, style: "normal" as const },
		{ name: SANS, data: medium, weight: 500 as const, style: "normal" as const },
		{ name: MONO, data: mono, weight: 400 as const, style: "normal" as const },
	]);

const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="36" fill="${INK}"/><path d="${LOGO_TN}" fill="${PAPER}"/><path d="${LOGO_10}" fill="${PAPER}"/></svg>`
).toString("base64")}`;

// ? Shortens at a word boundary, so a cut never lands mid-word
const clip = (text: string, max: number): string => {
	if (text.length <= max) return text;
	const cut = text.slice(0, max - 1);
	const space = cut.lastIndexOf(" ");
	return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,:;—-]+$/, "")}…`;
};

type Palette = {
	/** Marks, rules and the arrow */
	ink: string;
	/** The panel behind the cover */
	panel: string;
	/** Hollow shapes: graph nodes, stack layers */
	hollow: string;
	/** Small caption text */
	mute: string;
	/** The plate's frame */
	frame: string;
};

const PAPER_PANEL: Palette = {
	ink: INK,
	panel: CARD,
	hollow: PAPER,
	mute: MUTE,
	frame: "rgba(35,35,31,0.35)",
};
const INK_PANEL: Palette = {
	ink: PAPER,
	panel: INK,
	hollow: INK,
	mute: "#b8b4ac",
	frame: "rgba(243,239,232,0.35)",
};

const label = { fontFamily: MONO, fontSize: 17, letterSpacing: "0.1em", color: MUTE } as const;

type MarkProps = { post: PostSummary; palette: Palette; width: number };

// ─── The eight marks, drawn for Satori (inline SVG with explicit colours) ────
// ? Square marks use a 200 × 200 viewBox, wide ones 240 × 160; `width` sets the drawn size

const MazeMark = ({ post, palette: p, width }: MarkProps) => {
	const { wires, route, end } = getMaze(post);
	return (
		<svg width={width} height={width} viewBox="0 0 200 200" aria-hidden="true">
			<path
				d={wires}
				fill="none"
				stroke={p.ink}
				strokeOpacity={0.42}
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<path d={route} fill="none" stroke={p.ink} strokeWidth="2.4" strokeLinecap="square" />
			<rect x="93" y="93" width="14" height="14" fill={p.ink} />
			<circle cx={end.x} cy={end.y} r="5" fill={p.panel} stroke={p.ink} strokeWidth="2.4" />
		</svg>
	);
};

const WavesMark = ({ post, palette: p, width }: MarkProps) => {
	const { waves, square } = getWaves(post);
	return (
		<svg width={width} height={(width * 2) / 3} viewBox="0 0 240 160" aria-hidden="true">
			{waves.map(({ d, bold }) => (
				<path
					key={d}
					d={d}
					fill="none"
					stroke={p.ink}
					strokeOpacity={bold ? 1 : 0.45}
					strokeWidth={bold ? 2.6 : 1.2}
					strokeLinejoin="round"
				/>
			))}
			<rect x={square.x - 6} y={square.y - 6} width="12" height="12" fill={p.ink} />
		</svg>
	);
};

const RingsMark = ({ post, palette: p, width }: MarkProps) => (
	<svg width={width} height={width} viewBox="0 0 200 200" aria-hidden="true">
		{getRings(post).map(({ r, dash, start, faint }) => (
			<circle
				key={r}
				cx="100"
				cy="100"
				r={r}
				fill="none"
				stroke={p.ink}
				strokeOpacity={faint ? 0.4 : 1}
				strokeWidth={faint ? 1 : 1.6}
				strokeDasharray={dash}
				transform={`rotate(${start} 100 100)`}
			/>
		))}
		<rect x="94" y="94" width="12" height="12" fill={p.ink} />
	</svg>
);

const BarsMark = ({ post, palette: p, width }: MarkProps) => {
	const { bars, square } = getBars(post);
	return (
		<svg width={width} height={(width * 2) / 3} viewBox="0 0 240 160" aria-hidden="true">
			<line
				x1="0"
				y1="150.5"
				x2="240"
				y2="150.5"
				stroke={p.ink}
				strokeOpacity={0.4}
				strokeWidth="1"
			/>
			{bars.map(({ x, height, peak }) => (
				<rect
					key={x}
					x={x}
					y={150 - height}
					width="10"
					height={height}
					fill={p.ink}
					fillOpacity={peak ? 1 : 0.55}
				/>
			))}
			<rect x={square.x - 5} y={square.y} width="10" height="10" fill={p.ink} />
		</svg>
	);
};

const SpiralMark = ({ post, palette: p, width }: MarkProps) => {
	const { d, end } = getSpiral(post);
	return (
		<svg width={width} height={width} viewBox="0 0 200 200" aria-hidden="true">
			<path d={d} fill="none" stroke={p.ink} strokeWidth="1.8" strokeLinecap="round" />
			<rect x={end.x - 6} y={end.y - 6} width="12" height="12" fill={p.ink} />
			<circle cx="100" cy="100" r="3" fill={p.ink} />
		</svg>
	);
};

const GraphMark = ({ post, palette: p, width }: MarkProps) => {
	const { nodes, edges } = getGraph(post);
	return (
		<svg width={width} height={width} viewBox="0 0 200 200" aria-hidden="true">
			<path d={edges} fill="none" stroke={p.ink} strokeOpacity={0.45} strokeWidth="1.4" />
			{nodes.map(({ x, y, filled }) => (
				<circle
					key={`${x}-${y}`}
					cx={x}
					cy={y}
					r="6"
					fill={filled ? p.ink : p.hollow}
					stroke={p.ink}
					strokeWidth="2"
				/>
			))}
			<rect x="92" y="92" width="16" height="16" fill={p.ink} />
		</svg>
	);
};

const StackMark = ({ post, palette: p, width }: MarkProps) => {
	const { layers, square } = getStack(post);
	return (
		<svg width={width} height={(width * 2) / 3} viewBox="0 0 240 160" aria-hidden="true">
			{[...layers].reverse().map(({ x, y, width: layerWidth, top }) => (
				<rect
					key={y}
					x={x}
					y={y}
					width={layerWidth}
					height="18"
					rx="4"
					fill={top ? p.ink : p.hollow}
					stroke={p.ink}
					strokeWidth="1.6"
				/>
			))}
			<rect x={square.x} y={square.y} width="8" height="8" fill={p.hollow} />
		</svg>
	);
};

const DotsMark = ({ post, palette: p, width }: MarkProps) => (
	<svg width={width} height={(width * 90) / 144} viewBox="0 0 144 90" aria-hidden="true">
		{getDots(post).map((inked, index) => (
			<circle
				key={index}
				cx={9 + (index % 8) * 18}
				cy={9 + Math.floor(index / 8) * 18}
				r="6"
				fill={p.ink}
				fillOpacity={inked ? 1 : 0.14}
			/>
		))}
	</svg>
);

const MARKS: Record<CoverStyle, (props: MarkProps) => ReactNode> = {
	maze: MazeMark,
	waves: WavesMark,
	bars: BarsMark,
	spiral: SpiralMark,
	graph: GraphMark,
	stack: StackMark,
	dots: DotsMark,
	rings: RingsMark,
};

const WIDE_MARKS = new Set<CoverStyle>(["waves", "bars", "stack", "dots"]);

// ─── The cover panel: the mark in its composition, as on the site card ──────

const PANEL_W = 470;
const PANEL_H = 518;

const CoverArt = ({ post, palette: p }: { post: PostSummary; palette: Palette }) => {
	const { style, composition, shift } = getCoverVariant(post);
	const Mark = MARKS[style];
	const wide = WIDE_MARKS.has(style);

	if (composition === "bleed") {
		// ? Drawn at full size rather than CSS-scaled: Satori scales the rasterised SVG, which blurs
		const size = Math.round((wide ? 380 : 320) * 2.1);
		return (
			<div
				style={{
					display: "flex",
					position: "absolute",
					left: (PANEL_W - size) / 2 + (shift.x / 100) * PANEL_W,
					top: (PANEL_H - size) / 2 + (shift.y / 100) * PANEL_H,
					width: size,
					height: size,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<Mark post={post} palette={p} width={size} />
			</div>
		);
	}

	if (composition === "sheet") {
		return (
			<div style={{ display: "flex", flexWrap: "wrap", width: 3 * 128 + 2 * 12, gap: 12 }}>
				{getSheet(post).map(({ post: variant, picked }) => (
					<div
						key={variant.slug}
						style={{
							display: "flex",
							width: 128,
							height: 108,
							alignItems: "center",
							justifyContent: "center",
							opacity: picked ? 1 : 0.4,
						}}
					>
						<Mark post={variant} palette={p} width={wide ? 128 : 100} />
					</div>
				))}
			</div>
		);
	}

	if (composition === "plate") {
		const plate = 330;
		const tick = { position: "absolute", width: 14, height: 14 } as const;
		const edge = `1.5px solid ${p.ink}`;
		return (
			<div
				style={{
					display: "flex",
					position: "relative",
					width: plate,
					height: plate,
					alignItems: "center",
					justifyContent: "center",
					border: `1.5px solid ${p.frame}`,
				}}
			>
				<div style={{ ...tick, top: -10, left: -10, borderTop: edge, borderLeft: edge }} />
				<div style={{ ...tick, top: -10, right: -10, borderTop: edge, borderRight: edge }} />
				<div style={{ ...tick, bottom: -10, left: -10, borderBottom: edge, borderLeft: edge }} />
				<div style={{ ...tick, bottom: -10, right: -10, borderBottom: edge, borderRight: edge }} />
				<Mark post={post} palette={p} width={wide ? 270 : 250} />
			</div>
		);
	}

	return <Mark post={post} palette={p} width={wide ? 400 : 330} />;
};

type RouteProps = { params: Promise<{ slug: string[] }> };

// ? Articles only, each rendered once at build: notes and papers share the site's card (/og)
export const dynamicParams = false;

const getArticles = async () =>
	(await getBlogPosts()).filter((post) => getPostKind(post.slug) === "article");

export const generateStaticParams = async (): Promise<{ slug: string[] }[]> =>
	(await getArticles()).map((post) => ({ slug: [post.slug] }));

export const GET = async (_request: Request, { params }: RouteProps): Promise<Response> => {
	const slug = (await params).slug.join("/");
	const post = (await getArticles()).find((entry) => entry.slug === slug);
	if (!post) {
		return new Response("Not found", { status: 404 });
	}

	const summary = toPostSummary(post);
	const coverLabel = getCoverLabel(summary);
	const palette = getCoverVariant(summary).ink ? INK_PANEL : PAPER_PANEL;
	const title = clip(stripEmoji(summary.title), 110);
	const kicker = [coverLabel, summary.about].filter(Boolean).join(" · ");

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				gap: 48,
				padding: 56,
				backgroundColor: PAPER,
				color: INK,
				fontFamily: SANS,
			}}
		>
			{/* Left: mark, kicker and title, byline */}
			<div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
				<div style={{ display: "flex", alignItems: "center", gap: 16 }}>
					{/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain <img> */}
					<img src={LOGO_SRC} width={52} height={52} alt="" />
					<span style={{ fontWeight: 700, fontSize: 36, letterSpacing: "-0.07em" }}>
						{DATA.logoName}
					</span>
				</div>

				<div
					style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}
				>
					<span style={{ ...label, textTransform: "uppercase" }}>{kicker}</span>
					<div
						style={{
							display: "flex",
							marginTop: 18,
							fontWeight: 700,
							fontSize: title.length > 80 ? 46 : title.length > 50 ? 54 : 64,
							lineHeight: 1.04,
							letterSpacing: "-0.045em",
						}}
					>
						{title}
					</div>
				</div>

				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						paddingTop: 18,
						borderTop: `2px solid ${INK}`,
						...label,
						textTransform: "uppercase",
					}}
				>
					<span>{DATA.name}</span>
					<span>
						{formatDate(summary.publishedAt, true)} · {summary.readingTime} min
					</span>
				</div>
			</div>

			{/* Right: the post's cover, as on its card */}
			<div
				style={{
					display: "flex",
					position: "relative",
					alignItems: "center",
					justifyContent: "center",
					width: PANEL_W,
					height: PANEL_H,
					borderRadius: 28,
					backgroundColor: palette.panel,
					overflow: "hidden",
				}}
			>
				<CoverArt post={summary} palette={palette} />
				<span style={{ ...label, position: "absolute", top: 26, left: 28, color: palette.mute }}>
					{coverLabel.toUpperCase()}
				</span>
				<div
					style={{
						display: "flex",
						position: "absolute",
						right: 24,
						bottom: 24,
						alignItems: "center",
						justifyContent: "center",
						width: 58,
						height: 58,
						borderRadius: 29,
						border: `2px solid ${palette.ink}`,
						backgroundColor: palette.panel,
					}}
				>
					<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
						<path
							d="M7 17 17 7M9 7h8v8"
							fill="none"
							stroke={palette.ink}
							strokeWidth="2.2"
							strokeLinecap="square"
						/>
					</svg>
				</div>
			</div>
		</div>,
		{ width: 1200, height: 630, fonts: await loadFonts() }
	);
};
