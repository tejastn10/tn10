import { formatPart, getIssueNumber, getPostKind, type PostSummary } from "@/utils/blog";

// ? Everything a post's cover is drawn from. Articles get a generated mark, shared by the site card
// ? (PostCover) and the share image (/og/<slug>), so the preview on Twitter or LinkedIn is the same
// ? cover as on the site. Notes and papers get a cover of their own kind: the book, or the paper's
// ? first page (see getShelf).

type CoverStyle = "maze" | "waves" | "bars" | "spiral" | "graph" | "stack" | "dots" | "rings";

type CoverPost = Pick<PostSummary, "slug" | "title" | "part" | "readingTime" | "coverIndex">;

type Point = { x: number; y: number };

// ? FNV-1a, then xorshift: a stable stream of numbers per post, the same on server and client
const randomFor = (seed: string): (() => number) => {
	let state = 0x811c9dc5;
	for (const char of seed) {
		state = Math.imul(state ^ char.charCodeAt(0), 0x01000193) >>> 0;
	}
	return () => {
		state ^= state << 13;
		state ^= state >>> 17;
		state ^= state << 5;
		state >>>= 0;
		return state / 0x100000000;
	};
};

const STYLES: CoverStyle[] = ["maze", "waves", "bars", "spiral", "graph", "stack", "dots", "rings"];

// ? How the mark sits on the panel: centred; oversized and cropped by an edge; a contact sheet of
// ? six variants; or mounted on a plate, framed with crop marks
const COMPOSITIONS = ["centre", "bleed", "sheet", "plate"] as const;
type CoverComposition = (typeof COMPOSITIONS)[number];

/** Mark × composition × paper or ink: every post up to this many gets a combination of its own */
const COVER_DESIGNS = STYLES.length * COMPOSITIONS.length * 2;

type CoverVariant = {
	style: CoverStyle;
	composition: CoverComposition;
	/** An ink panel with paper marks, instead of paper with ink */
	ink: boolean;
	/** For the bleed: how far (% of the panel) the oversized mark is pushed toward a corner */
	shift: Point;
};

// ? coverIndex is the article's issue number, so it maps onto the 64 designs one-to-one: the mark changes every post,
// ? the composition every post and every eight, and paper/ink in pairs, so neighbours always
// ? differ on more than one axis. The drawing itself is then seeded by the post.
const getCoverVariant = ({ coverIndex, slug }: CoverPost): CoverVariant => {
	const u = ((coverIndex % COVER_DESIGNS) + COVER_DESIGNS) % COVER_DESIGNS;
	const mark = u % STYLES.length;
	const round = Math.floor(u / STYLES.length);
	const next = randomFor(`variant:${slug}`);
	const corner = Math.floor(next() * 4);

	return {
		style: STYLES[mark],
		composition: COMPOSITIONS[(mark + round) % COMPOSITIONS.length],
		ink: (Math.floor(round / 4) + Math.floor(mark / 2)) % 2 === 1,
		shift: {
			x: (corner % 2 ? 1 : -1) * Math.round(16 + next() * 12),
			y: (corner < 2 ? -1 : 1) * Math.round(12 + next() * 12),
		},
	};
};

// ? The six variants on a contact sheet: the same post, re-seeded, one of them picked out
const getSheet = <T extends CoverPost>(post: T): { post: T; picked: boolean }[] => {
	const picked = Math.floor(randomFor(`sheet:${post.slug}`)() * 6);
	return Array.from({ length: 6 }, (_, index) => ({
		post: { ...post, slug: `${post.slug}~${index}` },
		picked: index === picked,
	}));
};

// ? Top-left of the cover: "Issue 41", "Book notes · Part 01", "Research paper"
const getCoverLabel = ({ slug, part }: Pick<CoverPost, "slug" | "part">): string => {
	const kind = getPostKind(slug);
	if (kind === "article") {
		return `Issue ${getIssueNumber(slug) ?? "—"}`;
	}

	const name = kind === "note" ? "Book notes" : "Research paper";
	const partLabel = formatPart(part);
	return partLabel ? `${name} · ${partLabel}` : name;
};

// ─── Shelf covers, for notes and papers: the book stood on the panel, or the paper's first page.
// ─── Both lean a little their own way; the page's text is grey lines in seeded lengths.

type PaperLine = { kind: "line"; width: number } | { kind: "gap" } | { kind: "figure" };

type BookBinding = "rule" | "frame" | "band" | "block";

type Shelf = {
	/** Degrees the book or page leans */
	tilt: number;
	/** The book's front: a short rule, an inset frame, a band across it, or the pixel square */
	binding: BookBinding;
	/** Paper boards with ink type, instead of ink boards with paper type */
	paperBoards: boolean;
	/** Line lengths (%) of the abstract */
	abstract: number[];
	/** The body's two columns; one of them holds a figure */
	columns: PaperLine[][];
};

const PAPER_ROWS = 11;

const getShelf = ({ slug, title }: Pick<CoverPost, "slug" | "title">): Shelf => {
	const next = randomFor(`shelf:${slug}${title}`);
	const tilt = Math.round((next() * 5 - 2.5) * 10) / 10;
	const abstract = Array.from({ length: 4 }, (_, index) =>
		Math.round(index === 3 ? 35 + next() * 35 : 86 + next() * 14)
	);
	const figureIn = Math.floor(next() * 2);
	const columns = [0, 1].map((column) => {
		const lines: PaperLine[] = [];
		const figureAt = column === figureIn ? 1 + Math.floor(next() * (PAPER_ROWS - 5)) : -1;
		while (lines.length < PAPER_ROWS) {
			if (lines.length === figureAt) {
				lines.push({ kind: "figure" });
			} else if (lines.length > 2 && next() < 0.14 && lines.at(-1)?.kind === "line") {
				lines.push({ kind: "gap" });
			} else {
				const ends = lines.length === PAPER_ROWS - 1 || next() < 0.12;
				lines.push({ kind: "line", width: Math.round(ends ? 30 + next() * 40 : 88 + next() * 12) });
			}
		}
		return lines;
	});
	const binding = (["rule", "frame", "band", "block"] as const)[Math.floor(next() * 4)];
	return { tilt, binding, paperBoards: next() < 0.35, abstract, columns };
};

// ? The title as printed on the book or paper, without the "Reading Notes" this site adds. The
// ? book's cover keeps just its short title: "Database Internals: A Deep Dive…" → "Database Internals"
const getShelfTitle = (title: string, short = false): string => {
	const printed = stripEmoji(title).replace(/\s*[:—–-]\s*(reading )?notes$/i, "");
	return short ? printed.split(":")[0].trim() : printed;
};

// ? "Sanjay Ghemawat, Howard Gobioff, Shun-Tak Leung" → "Sanjay Ghemawat et al."
const shortAuthor = (author?: string): string | undefined =>
	author?.includes(",") ? `${author.split(",")[0].trim()} et al.` : author;

// ─── Maze: a 7×7 grid grown outward from the centre (a seeded depth-first walk), drawn as a
// ─── circuit; the route to the deepest cell is inked bold. viewBox 0 0 200 200.

const MAZE = 7;
const MAZE_STEP = 24;
const at = (index: number): number => 100 + (index - (MAZE - 1) / 2) * MAZE_STEP;

type Maze = { wires: string; route: string; end: { x: number; y: number } };

const getMaze = ({ slug, title }: CoverPost): Maze => {
	const next = randomFor(`maze:${slug}${title}`);
	const root = Math.floor((MAZE * MAZE) / 2);
	const parent = new Map<number, number>([[root, root]]);
	const depth = new Map<number, number>([[root, 0]]);
	const stack = [root];

	while (stack.length > 0) {
		const cell = stack[stack.length - 1];
		const x = cell % MAZE;
		const y = Math.floor(cell / MAZE);
		const open = [
			x > 0 && cell - 1,
			x < MAZE - 1 && cell + 1,
			y > 0 && cell - MAZE,
			y < MAZE - 1 && cell + MAZE,
		].filter((n): n is number => n !== false && !parent.has(n));

		if (open.length === 0) {
			stack.pop();
			continue;
		}
		const chosen = open[Math.floor(next() * open.length)];
		parent.set(chosen, cell);
		depth.set(chosen, (depth.get(cell) ?? 0) + 1);
		stack.push(chosen);
	}

	const point = (cell: number): string => `${at(cell % MAZE)} ${at(Math.floor(cell / MAZE))}`;
	const wires = [...parent]
		.filter(([cell]) => cell !== root)
		.map(([cell, from]) => `M${point(from)}L${point(cell)}`)
		.join("");

	// The deepest cell, then back up its parents to the centre
	let deepest = root;
	for (const [cell, d] of depth) if (d > (depth.get(deepest) ?? 0)) deepest = cell;
	const chain: number[] = [deepest];
	while (chain[chain.length - 1] !== root) chain.push(parent.get(chain[chain.length - 1]) ?? root);

	return {
		wires,
		route: `M${chain.reverse().map(point).join("L")}`,
		end: { x: at(deepest % MAZE), y: at(Math.floor(deepest / MAZE)) },
	};
};

// ─── Waves: seven contour lines, like a map of a small hill; the middle one is bold and the
// ─── pixel square rides it. viewBox 0 0 240 160; lines run past both edges so they can drift.

type Wave = { d: string; bold: boolean; drift: number };

const getWaves = ({
	slug,
	title,
}: CoverPost): { waves: Wave[]; square: { x: number; y: number } } => {
	const next = randomFor(`waves:${slug}${title}`);
	const f1 = 0.018 + next() * 0.022;
	const f2 = 0.04 + next() * 0.03;
	const p1 = next() * Math.PI * 2;
	const p2 = next() * Math.PI * 2;
	const lift = 6 + next() * 8;

	const yAt = (line: number, x: number): number => {
		const swell = 1 - Math.abs(line - 3) / 4;
		const amp = 3 + lift * swell;
		return (
			20 +
			line * 20 +
			amp * Math.sin(f1 * x + p1 + line * 0.45) +
			amp * 0.45 * Math.sin(f2 * x + p2)
		);
	};

	const waves = Array.from({ length: 7 }, (_, line) => {
		const points: string[] = [];
		for (let x = -24; x <= 264; x += 6) points.push(`${x} ${yAt(line, x).toFixed(1)}`);
		return { d: `M${points.join("L")}`, bold: line === 3, drift: line % 2 ? -10 : 10 };
	});

	const squareX = Math.round(70 + next() * 100);
	return { waves, square: { x: squareX, y: yAt(3, squareX) } };
};

type Ring = { r: number; dash?: string; start: number; turn: number; faint: boolean };

// ? Six concentric rings, each with its own dash pattern, starting angle and hover turn
const getRings = ({ slug, title }: CoverPost): Ring[] => {
	const next = randomFor(title + slug);
	return Array.from({ length: 6 }, (_, index) => {
		const dash = 2 + Math.round(next() * 22);
		return {
			r: 22 + index * 14,
			dash: next() > 0.25 ? `${dash} ${2 + Math.round(next() * 10)}` : undefined,
			start: Math.round(next() * 360),
			turn: (index % 2 ? -1 : 1) * (30 + Math.round(next() * 60)),
			faint: next() > 0.6,
		};
	});
};

// ─── Bars: fifteen bars from a seeded random walk, like a level meter; the pixel square sits on
// ─── the tallest. viewBox 0 0 240 160, baseline at y 150.

type Bar = { x: number; height: number; peak: boolean };

const getBars = ({ slug, title }: CoverPost): { bars: Bar[]; square: Point } => {
	const next = randomFor(`bars:${slug}${title}`);
	let level = 40 + next() * 50;
	const heights = Array.from({ length: 15 }, () => {
		level = Math.min(128, Math.max(16, level + (next() - 0.5) * 56));
		return Math.round(level);
	});
	const peak = heights.indexOf(Math.max(...heights));
	const bars = heights.map((height, index) => ({
		x: 10 + index * 15,
		height,
		peak: index === peak,
	}));
	return { bars, square: { x: bars[peak].x + 5, y: 150 - heights[peak] - 14 } };
};

// ─── Spiral: an Archimedean spiral with its own number of turns and starting angle, ending in
// ─── the pixel square. viewBox 0 0 200 200.

const getSpiral = ({ slug, title }: CoverPost): { d: string; end: Point } => {
	const next = randomFor(`spiral:${slug}${title}`);
	const turns = 2.6 + next() * 1.8;
	const start = next() * Math.PI * 2;
	const direction = next() > 0.5 ? 1 : -1;
	const total = turns * Math.PI * 2;
	const points: string[] = [];
	let end: Point = { x: 100, y: 100 };
	for (let t = 0; t <= total; t += 0.1) {
		const r = 6 + (80 * t) / total;
		end = {
			x: 100 + r * Math.cos(start + direction * t),
			y: 100 + r * Math.sin(start + direction * t),
		};
		points.push(`${end.x.toFixed(1)} ${end.y.toFixed(1)}`);
	}
	return { d: `M${points.join("L")}`, end };
};

// ─── Graph: nodes around the pixel-square hub, each wired to it, some also to their neighbour;
// ─── a few nodes are inked. viewBox 0 0 200 200.

type Node = Point & { filled: boolean };

const getGraph = ({ slug, title }: CoverPost): { nodes: Node[]; edges: string } => {
	const next = randomFor(`graph:${slug}${title}`);
	const count = 7 + Math.floor(next() * 4);
	const turn = next() * Math.PI * 2;
	const nodes = Array.from({ length: count }, (_, index) => {
		const angle = turn + (index / count) * Math.PI * 2 + (next() - 0.5) * 0.5;
		const radius = 44 + next() * 42;
		return {
			x: 100 + radius * Math.cos(angle),
			y: 100 + radius * Math.sin(angle),
			filled: next() > 0.72,
		};
	});
	const line = (a: Point, b: Point): string =>
		`M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
	const hub = { x: 100, y: 100 };
	const edges = nodes
		.map((node, index) => {
			const neighbour = nodes[(index + 1) % count];
			return line(hub, node) + (next() > 0.45 ? line(node, neighbour) : "");
		})
		.join("");
	return { nodes, edges };
};

// ─── Stack: five layers, each shifted its own way, the top one inked; on hover they fan out.
// ─── viewBox 0 0 240 160.

type Layer = { x: number; y: number; width: number; top: boolean; spread: number };

const getStack = ({ slug, title }: CoverPost): { layers: Layer[]; square: Point } => {
	const next = randomFor(`stack:${slug}${title}`);
	const layers = Array.from({ length: 5 }, (_, index) => {
		const width = 112 + Math.round(next() * 56);
		return {
			x: Math.round(120 - width / 2 + (next() - 0.5) * 44),
			y: 26 + index * 22,
			width,
			top: index === 0,
			spread: (index - 2) * 5,
		};
	});
	const [top] = layers;
	return { layers, square: { x: top.x + top.width - 22, y: top.y + 5 } };
};

// ─── Dots: a 40-dot matrix with one inked dot per minute of reading (at least six, so a short
// ─── post still reads as a pattern), scattered by the post's seed. viewBox 0 0 144 90.

const DOT_MATRIX = 40;

const getDots = ({ slug, title, readingTime }: CoverPost): boolean[] => {
	const next = randomFor(`dots:${slug}${title}`);
	const order = Array.from({ length: DOT_MATRIX }, (_, index) => index);
	for (let index = order.length - 1; index > 0; index--) {
		const swap = Math.floor(next() * (index + 1));
		[order[index], order[swap]] = [order[swap], order[index]];
	}
	const inked = new Set(order.slice(0, Math.min(Math.max(readingTime, 6), DOT_MATRIX)));
	return order.map((_, index) => inked.has(index));
};

const stripEmoji = (text: string): string =>
	text
		.replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}/gu, "")
		.replace(/\s+/g, " ")
		.trim();

export {
	type BookBinding,
	COVER_DESIGNS,
	type CoverComposition,
	type CoverStyle,
	type CoverVariant,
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
	stripEmoji,
};
