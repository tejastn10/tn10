import type { JSX } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { POST_SLICE_NUMBER } from "@/constants/values";
import { PostCover } from "@/containers/PostCover";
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
		<div className="page">
			<PageIntro
				kicker="Blog / Notes & papers"
				aside={`${posts.length} entries`}
				title="Read, then *written up.*"
				sub={metadata.description}
			/>

			<Reveal y={10} className="kicker label border-t border-border pt-3">
				<span>Latest</span>
			</Reveal>

			{featuredPosts.length > 0 ? (
				<div className="mt-[clamp(1.5rem,4vw,2.5rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
					{featuredPosts.map((post, index) => (
						<Reveal key={post.slug} delay={(index % 2) * 0.12}>
							<PostCover post={post} index={index} />
						</Reveal>
					))}
				</div>
			) : (
				<p className="py-10 text-center text-muted-foreground">
					No notes or papers yet. Check back later!
				</p>
			)}

			{remainingPosts.length > 0 && <NotesRemainingSection remaining={remainingPosts} />}
		</div>
	);
};

export default NotesAndPapersPage;
