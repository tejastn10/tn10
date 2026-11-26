import type { JSX } from "react";
import { BlurFade } from "@/components/animated/BlurFade";
import { BoxReveal } from "@/components/animated/BoxReveal";

import { BLUR_FADE_DELAY, BOX_REVEAL_DURATION } from "@/constants/ui";

import { POST_SLICE_NUMBER } from "@/constants/values";
import { NoteCard } from "@/containers/NoteCard";
import { getBlogPosts } from "@/data/blog";
import { isNoteOrPaper, sortBlogPosts, toPostSummary } from "@/utils/blog";
import { NotesRemainingSection } from "./remaining-section";

export const metadata = {
	title: "Notes & Papers",
	description:
		"Working notes on technical books and research papers I'm reading — O'Reilly-style deep dives and paper summaries, updated as I go.",
};

const NotesAndPapersPage = async (): Promise<JSX.Element> => {
	const posts = (await getBlogPosts())
		.filter((post) => isNoteOrPaper(post.slug))
		.sort(sortBlogPosts)
		.map(toPostSummary);

	const featuredPosts = posts.slice(0, POST_SLICE_NUMBER);

	const remainingPosts = posts.slice(POST_SLICE_NUMBER);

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
				<span className="section-label">[ Featured ]</span>
				<h2 className="font-bold text-3xl mb-4 tracking-tighter">Featured</h2>
			</BlurFade>

			{featuredPosts.length > 0 ? (
				<BlurFade delay={BLUR_FADE_DELAY * 4}>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
						{featuredPosts.map((post) => (
							<NoteCard key={post.slug} {...post} />
						))}
					</div>
				</BlurFade>
			) : (
				<BlurFade delay={BLUR_FADE_DELAY * 4}>
					<p className="text-muted-foreground text-center py-8">
						No notes or papers yet. Check back later!
					</p>
				</BlurFade>
			)}

			{remainingPosts.length > 0 && <NotesRemainingSection remaining={remainingPosts} />}
		</section>
	);
};

export default NotesAndPapersPage;
