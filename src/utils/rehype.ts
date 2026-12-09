import type { Element, ElementContent, Root } from "hast";
import { toString as hastToString } from "hast-util-to-string";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

import { emojiGrapheme, graphemes } from "@/utils/emoji";

type TocEntry = {
	id: string;
	text: string;
	depth: 2 | 3;
};

declare module "vfile" {
	interface DataMap {
		toc: TocEntry[];
	}
}

type RehypeArticleOptions = {
	siteUrl: string;
};

const isWhitespace = (node: ElementContent): boolean =>
	node.type === "text" && node.value.trim() === "";

const meaningfulChildren = (node: Element): ElementContent[] =>
	node.children.filter((child) => !isWhitespace(child));

const isElement = (node: ElementContent | undefined, tagName: string): node is Element =>
	node?.type === "element" && node.tagName === tagName;

const wideGlyph = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;

const cell = (tagName: string, value: string, properties = {}): ElementContent => ({
	type: "element",
	tagName,
	properties,
	children: [{ type: "text", value }],
});

// ? Short custom elements keep the markup small (a post can have 10k+ code characters):
// ? <x-c> one character, <x-w> one wide glyph (emoji), <x-s> a run of spaces (or a tab) sized by --n
const toCells = (children: ElementContent[]): ElementContent[] =>
	children.flatMap((child): ElementContent[] => {
		if (child.type === "element") {
			return [{ ...child, children: toCells(child.children) }];
		}
		if (child.type !== "text") {
			return [child];
		}

		const cells: ElementContent[] = [];
		let spaces = 0;
		const flushSpaces = (): void => {
			if (spaces === 1) cells.push(cell("x-c", " "));
			if (spaces > 1) cells.push(cell("x-s", " ".repeat(spaces), { style: `--n:${spaces}` }));
			spaces = 0;
		};

		for (const { segment } of graphemes.segment(child.value)) {
			if (segment === " ") {
				spaces++;
				continue;
			}
			flushSpaces();
			// * A tab keeps the real character (so copy gives a tab) but takes four columns
			if (segment === "\t") cells.push(cell("x-s", segment, { style: "--n:4" }));
			else if (segment === "\n") cells.push({ type: "text", value: segment });
			else cells.push(cell(wideGlyph.test(segment) ? "x-w" : "x-c", segment));
		}
		flushSpaces();
		return cells;
	});

// ? The site font isn't monospaced, so code blocks (and the ASCII diagrams in them) would drift
// ? out of alignment. Putting every character in a fixed-width cell keeps the font and lines up
// ? the columns; the text content is unchanged, so copy/paste and syndication are unaffected.
const rehypeCodeGrid: Plugin<[], Root> = () => (tree) => {
	visit(tree, "element", (node) => {
		if (node.tagName !== "pre") {
			return;
		}
		node.children = toCells(node.children);
		return "skip";
	});
};

// ? Fonts earlier in the stack carry monochrome glyphs for some emoji (⚙️, ⚖️, 🕳️), so the
// ? browser mixes flat and colour emoji. Wrapping each one pins it to the colour emoji fonts.
const rehypeEmoji: Plugin<[], Root> = () => (tree) => {
	visit(tree, (node, index, parent) => {
		if (node.type === "element" && (node.tagName === "pre" || node.tagName === "code")) {
			return "skip";
		}
		if (node.type !== "text" || !parent || index === undefined || !emojiGrapheme.test(node.value)) {
			return;
		}

		const parts: ElementContent[] = [];
		let text = "";
		for (const { segment } of graphemes.segment(node.value)) {
			if (!emojiGrapheme.test(segment)) {
				text += segment;
				continue;
			}
			if (text) parts.push({ type: "text", value: text });
			text = "";
			parts.push({
				type: "element",
				tagName: "span",
				properties: { className: ["emoji"] },
				children: [{ type: "text", value: segment }],
			});
		}
		if (text) parts.push({ type: "text", value: text });

		parent.children.splice(index, 1, ...parts);
		return index + parts.length;
	});
};

// ? Post-processing for article HTML, so it reads well on the site and survives syndication
// ? (Medium import, RSS readers): absolute URLs, safe external links, lazy images, image
// ? captions, scrollable tables, the italic intro "lede", and a table of contents in
// ? `file.data.toc`.
const rehypeArticle: Plugin<[RehypeArticleOptions], Root> = ({ siteUrl }) => {
	const site = new URL(siteUrl);

	const absolutise = (value: unknown): unknown => {
		if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
			return value;
		}
		return new URL(value, site).toString();
	};

	return (tree, file) => {
		const toc: TocEntry[] = [];

		visit(tree, "element", (node, index, parent) => {
			if (/^h[2-6]$/.test(node.tagName) && typeof node.properties.id === "string") {
				// * A heading that starts with an emoji slugs to "-title" (or "\uFE0F-title" for emoji
				// * like ⚙️); drop everything before the first letter or digit
				const slug = node.properties.id;
				const id = slug.replace(/^[^\p{L}\p{N}]+/u, "");
				node.properties.id = id;
				for (const child of node.children) {
					if (isElement(child, "a") && child.properties.href === `#${slug}`) {
						child.properties.href = `#${id}`;
					}
				}

				if (node.tagName === "h2" || node.tagName === "h3") {
					toc.push({ id, text: hastToString(node).trim(), depth: node.tagName === "h2" ? 2 : 3 });
				}
			}

			if (node.tagName === "a") {
				node.properties.href = absolutise(node.properties.href) as string;
				const href = node.properties.href;
				if (
					typeof href === "string" &&
					/^https?:\/\//.test(href) &&
					new URL(href).host !== site.host
				) {
					node.properties.target = "_blank";
					node.properties.rel = ["noopener", "noreferrer"];
				}
			}

			if (node.tagName === "img") {
				node.properties.src = absolutise(node.properties.src) as string;
				node.properties.loading = "lazy";
				node.properties.decoding = "async";
			}

			// * Code sits in a framed block with a header strip (language left, copy button right), so
			// * the button never covers the code or scrolls away with it
			if (node.tagName === "pre" && parent && index !== undefined) {
				const language = node.properties["data-language"] ?? node.properties.dataLanguage;
				parent.children[index] = {
					type: "element",
					tagName: "div",
					properties: {
						className: ["code-block"],
						dataLanguage:
							typeof language === "string" && !/^(txt|plain(text)?)$/.test(language)
								? language
								: "text",
					},
					children: [node],
				};
				return "skip";
			}

			// * Wide tables scroll inside their own box instead of widening the page on mobile
			if (node.tagName === "table" && parent && index !== undefined) {
				if (parent.type === "element" && parent.tagName === "div") return;
				parent.children[index] = {
					type: "element",
					tagName: "div",
					properties: { className: ["table-scroll"] },
					children: [node],
				};
				return "skip";
			}

			if (node.tagName !== "p" || !parent || index === undefined) {
				return;
			}

			const children = meaningfulChildren(node);
			const [only] = children;

			// * A paragraph that is only `_..._` is the italic intro at the top of a post
			if (children.length === 1 && isElement(only, "em")) {
				node.properties.className = ["lede"];
				return;
			}

			// * `![alt](src "caption")` on its own line becomes a figure with a caption
			if (
				children.length === 1 &&
				isElement(only, "img") &&
				typeof only.properties.title === "string"
			) {
				const caption = only.properties.title;
				delete only.properties.title;
				parent.children[index] = {
					type: "element",
					tagName: "figure",
					properties: {},
					children: [
						only,
						{
							type: "element",
							tagName: "figcaption",
							properties: {},
							children: [{ type: "text", value: caption }],
						},
					],
				};
			}
		});

		file.data.toc = toc;
	};
};

export { rehypeArticle, rehypeCodeGrid, rehypeEmoji, type TocEntry };
