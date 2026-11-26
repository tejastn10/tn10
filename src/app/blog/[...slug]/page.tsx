import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JSX } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { ScrollProgress } from "@/components/animated/ScrollProgress";

import { getLogo } from "@/components/icons/Icons";
import { ArticleContent } from "@/components/ui/ArticleContent";
import { TableOfContents } from "@/components/ui/TableOfContents";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { PostHeader } from "@/containers/PostHeader";
import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import {
	calculateReadingTime,
	getIssueNumber,
	getPostDescription,
	getPostImage,
	getPostKind,
} from "@/utils/blog";
import { formatDate } from "@/utils/date";

type BlogProps = {
	params: Promise<{ slug: string[] }>;
};

export const generateStaticParams = async (): Promise<
	{
		slug: string[];
	}[]
> => {
	const posts = await getBlogPosts();
	return posts.map((post) => ({ slug: post.slug.split("/") }));
};

export const generateMetadata = async ({ params }: BlogProps): Promise<Metadata | undefined> => {
	const slug = (await params).slug.join("/");
	const post = await getPost(slug);

	if (!post) {
		return undefined;
	}

	const { title, publishedAt: publishedTime, about } = post.metadata;
	const description = getPostDescription(post);
	const modifiedTime = post.metadata.updatedAt ?? publishedTime;
	const url = `/blog/${post.slug}`;
	const ogImage = getPostImage(post);

	return {
		title,
		description,
		authors: [{ name: DATA.name, url: DATA.url }],
		keywords: about ? [about] : undefined,
		alternates: { canonical: url },
		openGraph: {
			title,
			description,
			type: "article",
			publishedTime,
			modifiedTime,
			authors: [DATA.url],
			tags: about ? [about] : undefined,
			url,
			siteName: DATA.name,
			locale: "en_US",
			images: [
				{
					url: ogImage,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [ogImage],
		},
	};
};

const Blog = async ({ params }: BlogProps): Promise<JSX.Element> => {
	const slug = (await params).slug.join("/");
	const post = await getPost(slug);

	if (!post) {
		notFound();
	}

	const Icon = getLogo(post.metadata.about);

	const formattedDate = formatDate(post.metadata.publishedAt, true);
	const readingTime = calculateReadingTime(post.source);
	const postUrl = `${DATA.url}/blog/${post.slug}`;
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.metadata.title,
		datePublished: post.metadata.publishedAt,
		dateModified: post.metadata.updatedAt ?? post.metadata.publishedAt,
		description: getPostDescription(post),
		image: getPostImage(post),
		url: postUrl,
		mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
		keywords: post.metadata.about,
		author: {
			"@type": "Person",
			name: DATA.name,
			url: DATA.url,
		},
	};

	return (
		<section className="relative pb-16">
			<ScrollProgress />

			<script
				type="application/ld+json"
				suppressHydrationWarning
				// biome-ignore lint/security/noDangerouslySetInnerHtml: Safe JSON-LD structured data
				dangerouslySetInnerHTML={{
					// ? Escape "<" so a title containing "</script>" can't break out of the tag
					__html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
				}}
			/>

			<PostHeader
				kind={getPostKind(post.slug)}
				title={post.metadata.title}
				Icon={Icon}
				date={formattedDate}
				readingTime={readingTime}
				about={post.metadata.about}
				issue={getIssueNumber(post.slug)}
				author={post.metadata.author ?? DATA.name}
				readingStatus={post.metadata.readingStatus}
				part={post.metadata.part}
			/>

			{post.toc.length >= 3 && (
				<BlurFade delay={BLUR_FADE_DELAY * 4}>
					<TableOfContents entries={post.toc} />
				</BlurFade>
			)}

			<BlurFade delay={BLUR_FADE_DELAY * 4}>
				<ArticleContent
					html={post.source}
					className="prose dark:prose-invert leading-[1.5] w-full max-w-none"
				/>
			</BlurFade>
		</section>
	);
};

export default Blog;
