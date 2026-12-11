import { WORDS_PER_MINUTE } from "@/constants/blog";
import type { Post } from "@/data/blog";
import { DATA } from "@/data/resume";

type PostKind = "article" | "note" | "paper";

const calculateReadingTime = (html: string): number => {
	const text = html.replace(/<[^>]*>/g, ""); // Strip HTML tags
	const words = text.trim().split(/\s+/).length;

	return Math.ceil(words / WORDS_PER_MINUTE); // Assuming 200 words per minute
};

const sortBlogPosts = (a: Post, b: Post): number => {
	return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
};

// ? Notes live under blog/notes/, papers under blog/papers/, everything else is an article
const getPostKind = (slug: string): PostKind => {
	if (slug.startsWith("papers/")) return "paper";
	if (slug.startsWith("notes/")) return "note";
	return "article";
};

const isNoteOrPaper = (slug: string): boolean => getPostKind(slug) !== "article";

// ? Articles are numbered by file name (blog/40.mdx is issue 40)
const getIssueNumber = (slug: string): string | undefined =>
	/^\d+$/.test(slug) ? slug.padStart(2, "0") : undefined;

const formatPart = (part?: number): string | undefined =>
	part ? `Part ${String(part).padStart(2, "0")}` : undefined;

// ? Frontmatter uses a YAML block scalar for `description`, which keeps its line breaks
const getPostDescription = ({ metadata }: Pick<Post, "metadata">): string | undefined =>
	(metadata.description ?? metadata.summary)?.replace(/\s+/g, " ").trim();

// ? Articles share their generated cover; notes and papers use the site's card
const getPostImage = (post: Post): string => {
	if (post.metadata.image) return `${DATA.url}${post.metadata.image}`;
	return getPostKind(post.slug) === "article" ? `${DATA.url}/og/${post.slug}` : `${DATA.url}/og`;
};

// ? What a post card needs. Client list sections get this instead of a Post, so the rendered
// ? HTML of every article isn't serialized into the page
type PostSummary = Pick<Post, "slug"> &
	Pick<
		Post["metadata"],
		"title" | "publishedAt" | "about" | "author" | "readingStatus" | "part"
	> & {
		description: string;
		readingTime: number;
		/** Articles: picks the cover design (see utils/cover) */
		coverIndex: number;
	};

const toPostSummary = ({ slug, source, metadata, coverIndex }: Post): PostSummary => ({
	slug,
	title: metadata.title,
	publishedAt: metadata.publishedAt,
	about: metadata.about,
	author: metadata.author,
	readingStatus: metadata.readingStatus,
	part: metadata.part,
	description: getPostDescription({ metadata }) ?? "",
	readingTime: calculateReadingTime(source),
	coverIndex: coverIndex ?? 0,
});

export {
	calculateReadingTime,
	formatPart,
	getIssueNumber,
	getPostDescription,
	getPostImage,
	getPostKind,
	isNoteOrPaper,
	type PostKind,
	type PostSummary,
	sortBlogPosts,
	toPostSummary,
};
