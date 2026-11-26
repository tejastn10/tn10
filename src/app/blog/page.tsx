import Link from "next/link";
import type { JSX } from "react";
import { BentoCard, type BentoCardProps, BentoGrid } from "@/components/animated/BentoGrid";
import { BlurFade } from "@/components/animated/BlurFade";
import { BoxReveal } from "@/components/animated/BoxReveal";

import { getLogo, Icons } from "@/components/icons/Icons";
import { Button } from "@/components/ui/Button";
import { BLUR_FADE_DELAY, BOX_REVEAL_DURATION } from "@/constants/ui";

import { POST_SLICE_NUMBER } from "@/constants/values";
import { NoteCard } from "@/containers/NoteCard";
import { getBlogPosts } from "@/data/blog";
import { getIssueNumber, isNoteOrPaper, sortBlogPosts, toPostSummary } from "@/utils/blog";
import { formatDate } from "@/utils/date";
import { RemainingSection } from "./remaining-section";

const NOTES_PREVIEW_COUNT = 2;

export const metadata = {
	title: "Blog",
	description:
		"Welcome to my blog! Here, you will find my thoughts on software development, life, and anything else that comes to mind.",
};

const BlogPage = async (): Promise<JSX.Element> => {
	// ? Copy before sorting: getBlogPosts() is cached and shared within the render
	const allPosts = [...(await getBlogPosts())].sort(sortBlogPosts);
	const posts = allPosts.filter((post) => !isNoteOrPaper(post.slug));
	const notesAndPapers = allPosts.filter((post) => isNoteOrPaper(post.slug));

	const recentPosts: BentoCardProps[] = posts.slice(0, POST_SLICE_NUMBER).map((post, index) => ({
		variant: "post",
		name: post.metadata.title,
		className:
			index % 4 === 0 || index % 4 === 3 ? "col-span-3 lg:col-span-2" : "col-span-3 lg:col-span-1",
		Icon: getLogo(post.metadata.about),
		meta: post.metadata.about,
		date: formatDate(post.metadata.publishedAt, true),
		issue: getIssueNumber(post.slug),
		href: `/blog/${post.slug}`,
		cta: "Read",
	}));

	const remainingPosts = posts.slice(POST_SLICE_NUMBER).map(toPostSummary);

	return (
		<section>
			<BlurFade delay={BLUR_FADE_DELAY}>
				<BoxReveal duration={BOX_REVEAL_DURATION}>
					<h1 className="font-bold text-6xl mb-4 tracking-tighter">{metadata.title}</h1>
				</BoxReveal>
				<BoxReveal duration={BOX_REVEAL_DURATION * 1.2}>
					<h3 className="text-sm text-muted-foreground pb-6">{metadata.description}</h3>
				</BoxReveal>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 2}>
				<span className="section-label">[ Recent ]</span>
				<h2 className="font-bold text-3xl mb-4 tracking-tighter">Recent Posts</h2>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 4}>
				<BentoGrid className="auto-rows-[14rem]">
					{recentPosts.map((post) => (
						<BentoCard key={post.href} {...post} />
					))}
				</BentoGrid>
			</BlurFade>

			{notesAndPapers.length > 0 && (
				<BlurFade delay={BLUR_FADE_DELAY * 6} className="border-t border-border pt-8 mt-8 block">
					<div className="flex items-end justify-between mb-8 gap-4">
						<div>
							<span className="section-label">[ Notes & Papers ]</span>
							<h2 className="font-bold text-3xl tracking-tighter">Book Notes & Research Papers</h2>
						</div>
						<Button variant="outline" size="sm" asChild className="shrink-0 group/cta">
							<Link href="/blog/notes-and-papers">
								View All
								<span className="transition-transform duration-200 group-hover/cta:translate-x-1 inline-block">
									{Icons.chevron()}
								</span>
							</Link>
						</Button>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
						{notesAndPapers.slice(0, NOTES_PREVIEW_COUNT).map((post, index) => (
							<BlurFade key={post.slug} delay={BLUR_FADE_DELAY * 7 + index * 0.05}>
								<NoteCard {...toPostSummary(post)} />
							</BlurFade>
						))}
					</div>
				</BlurFade>
			)}

			<RemainingSection remaining={remainingPosts} />
		</section>
	);
};

export default BlogPage;
