import type { MetadataRoute } from "next";

import { getBlogPosts } from "@/data/blog";
import { getBooks } from "@/data/book";
import { DATA } from "@/data/resume";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	const [posts, books] = await Promise.all([getBlogPosts(), getBooks()]);

	const pages = ["", "/work", "/projects", "/blog", "/blog/notes-and-papers", "/books"].map(
		(path) => ({ url: `${DATA.url}${path}` })
	);

	return [
		...pages,
		...posts.map((post) => ({
			url: `${DATA.url}/blog/${post.slug}`,
			lastModified: post.metadata.updatedAt ?? post.metadata.publishedAt,
		})),
		...books.map((book) => ({ url: `${DATA.url}/books/${book.slug}` })),
	];
};

export default sitemap;
