import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { getPostDescription, sortBlogPosts } from "@/utils/blog";

// ? Built once at build time; posts only change on deploy
export const dynamic = "force-static";

const escapeXml = (value: string): string =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");

// ? "]]>" inside the HTML would end the CDATA section early
const cdata = (value: string): string => `<![CDATA[${value.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

export const GET = async (): Promise<Response> => {
	const posts = (await getBlogPosts()).sort(sortBlogPosts);
	const feedUrl = `${DATA.url}/blog/rss.xml`;

	const items = posts
		.map((post) => {
			const url = `${DATA.url}/blog/${post.slug}`;
			return `
		<item>
			<title>${escapeXml(post.metadata.title)}</title>
			<link>${url}</link>
			<guid isPermaLink="true">${url}</guid>
			<pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
			<description>${escapeXml(getPostDescription(post) ?? "")}</description>
			${post.metadata.about ? `<category>${escapeXml(post.metadata.about)}</category>` : ""}
			<content:encoded>${cdata(post.source)}</content:encoded>
		</item>`;
		})
		.join("");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
	<channel>
		<title>${escapeXml(`${DATA.name} — Blog`)}</title>
		<link>${DATA.url}/blog</link>
		<description>${escapeXml(DATA.description)}</description>
		<language>en</language>
		<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />${items}
	</channel>
</rss>`;

	return new Response(xml, {
		headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
	});
};
