import fs from "node:fs";
import path from "node:path";
import rehypeShiki from "@shikijs/rehype";
import matter from "gray-matter";
import { cache } from "react";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";

import { unified } from "unified";

import type { ReadingStatus } from "@/constants/book";
import type { TECH } from "@/constants/data";
import { DATA } from "@/data/resume";
import { monochrome } from "@/utils/code-theme";
import { rehypeArticle, rehypeCodeGrid, rehypeEmoji, type TocEntry } from "@/utils/rehype";

// ? Mirrors the frontmatter actually used in blog/**/*.mdx
type PostMetadata = {
	title: string;
	publishedAt: string;
	description?: string;
	about: TECH;
	updatedAt?: string;
	image?: string;
	/** Legacy alias for description */
	summary?: string;
	/** Notes and papers only */
	author?: string;
	readingStatus?: ReadingStatus;
	series?: string;
	part?: number;
};

type Post = {
	source: string;
	metadata: PostMetadata;
	slug: string;
	toc: TocEntry[];
	/** Articles only: picks the cover design (the issue number), set by getBlogPosts */
	coverIndex?: number;
};

type RenderedMarkdown = {
	html: string;
	toc: TocEntry[];
};

type MarkdownToHTML = (markdown: string) => Promise<string>;

const getMDXFiles = (directory: string, recursive = false): string[] => {
	try {
		const entries = fs.readdirSync(directory, { withFileTypes: true });

		let files: string[] = entries
			.filter((entry) => entry.isFile() && path.extname(entry.name) === ".mdx")
			.map((entry) => path.join(directory, entry.name));

		if (recursive) {
			const folders = entries.filter((entry) => entry.isDirectory());
			for (const folder of folders) {
				const folderFiles = getMDXFiles(path.join(directory, folder.name), true);
				files = files.concat(folderFiles);
			}
		}

		return files;
	} catch (error) {
		console.error(`Error reading directory ${directory}:`, error);
		return [];
	}
};

// ? Built once and reused: plugin setup (and Shiki's highlighter) isn't repeated per post
const processor = unified()
	.use(remarkParse) // Parses Markdown
	.use(remarkGfm) // Adds GFM (tables, strikethrough, task lists); must run before remarkRehype
	.use(remarkRehype) // Transforms Markdown to HTML
	.use(rehypeSlug) // Adds ids to headings
	.use(rehypeAutolinkHeadings, {
		behavior: "append",
		properties: { className: ["heading-anchor"], ariaLabel: "Link to this section" },
	}) // Empty anchor, so it adds no text when the post is imported elsewhere
	.use(rehypeShiki, {
		theme: monochrome,
		transformers: [
			{
				pre(node) {
					node.properties["data-language"] = this.options.lang;
				},
			},
		],
	}) // Adds syntax highlighting
	.use(rehypeCodeGrid) // Fixed-width cells so code and diagrams align in the site font
	.use(rehypeEmoji) // Pins emoji to colour emoji fonts
	.use(rehypeArticle, { siteUrl: DATA.url }) // Links, images, lede, table of contents
	.use(rehypeStringify) // Serializes HTML as a string
	.freeze();

const renderMarkdown = async (markdown: string): Promise<RenderedMarkdown> => {
	try {
		const result = await processor.process(markdown);
		return { html: result.toString(), toc: result.data.toc ?? [] };
	} catch (error) {
		console.error("Error processing markdown:", error);
		return { html: "", toc: [] };
	}
};

const markdownToHTML: MarkdownToHTML = async (markdown) => (await renderMarkdown(markdown)).html;

// ? cache(): generateMetadata and the page both ask for the same post in one render
const getPost = cache(async (slug: string): Promise<Post | null> => {
	try {
		const filePath = path.join("blog", `${slug}.mdx`);
		const source = fs.readFileSync(filePath, "utf-8");
		const { content: rawContent, data: metadata } = matter(source);
		const { html, toc } = await renderMarkdown(rawContent);

		return {
			source: html,
			metadata: metadata as PostMetadata,
			slug,
			toc,
		};
	} catch (error) {
		console.error(`Error reading post for slug "${slug}":`, error);
		return null;
	}
});

const getBlogPosts = cache(async (): Promise<Post[]> => {
	const dir = path.join(process.cwd(), "blog");
	const posts = await Promise.all(
		getMDXFiles(dir, true).map((file) => {
			const relativePath = path.relative(dir, file);
			return getPost(relativePath.slice(0, -path.extname(relativePath).length));
		})
	);

	return posts
		.filter((post): post is Post => post !== null)
		.map((post) => (/^\d+$/.test(post.slug) ? { ...post, coverIndex: Number(post.slug) } : post));
});

export {
	getBlogPosts,
	getMDXFiles,
	getPost,
	type MarkdownToHTML,
	markdownToHTML,
	// ? Types
	type Post,
	type PostMetadata,
};
