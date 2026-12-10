import Link from "next/link";
import type { JSX } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { PageIntro } from "@/components/ui/PageIntro";
import { SectionHead } from "@/components/ui/SectionHead";
import { POST_SLICE_NUMBER } from "@/constants/values";
import { PostCover } from "@/containers/PostCover";
import { getBlogPosts } from "@/data/blog";
import { isNoteOrPaper, sortBlogPosts, toPostSummary } from "@/utils/blog";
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

	const recentPosts = posts.slice(0, POST_SLICE_NUMBER).map(toPostSummary);
	const remainingPosts = posts.slice(POST_SLICE_NUMBER).map(toPostSummary);

	return (
		<div className="page">
			<PageIntro
				kicker="Blog"
				aside={`${posts.length} articles · ${notesAndPapers.length} notes`}
				title="Field *notes.*"
				sub="Databases, runtimes, queues and the occasional outage: what I learned, written down while it's still fresh."
			/>

			<section>
				<Reveal y={10} className="kicker label border-t border-border pt-3">
					<span>Latest</span>
					<a href="/blog/rss.xml" className="transition-colors hover:text-foreground">
						RSS ↗
					</a>
				</Reveal>
				<div className="mt-[clamp(1.5rem,4vw,2.5rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
					{recentPosts.map((post, index) => (
						<Reveal key={post.slug} delay={(index % 2) * 0.12}>
							<PostCover post={post} index={index} />
						</Reveal>
					))}
				</div>
			</section>

			{notesAndPapers.length > 0 && (
				<section className="pt-[clamp(4rem,9vw,7rem)]">
					<SectionHead
						kicker="Notes & papers"
						aside={`${notesAndPapers.length} entries`}
						title="Books and *papers.*"
					/>
					<div className="mt-[clamp(2rem,5vw,3rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
						{notesAndPapers.slice(0, NOTES_PREVIEW_COUNT).map((post, index) => (
							<Reveal key={post.slug} delay={index * 0.1}>
								<PostCover post={toPostSummary(post)} index={index} />
							</Reveal>
						))}
					</div>
					<Reveal className="mt-8">
						<Link href="/blog/notes-and-papers" className="pill ghost">
							All notes &amp; papers
							<span className="disc">
								<Arrow />
							</span>
						</Link>
					</Reveal>
				</section>
			)}

			<RemainingSection remaining={remainingPosts} />
		</div>
	);
};

export default BlogPage;
