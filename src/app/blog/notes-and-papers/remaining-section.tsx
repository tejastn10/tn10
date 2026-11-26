"use client";

import type { FC } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { POSTS_PER_PAGE } from "@/constants/blog";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { NoteCard } from "@/containers/NoteCard";
import { usePagedSearch } from "@/hooks/usePagedSearch";
import type { PostSummary } from "@/utils/blog";

type NotesRemainingSectionProps = {
	remaining: PostSummary[];
};

const matchesPost = (post: PostSummary, query: string): boolean =>
	post.title.toLowerCase().includes(query);

const NotesRemainingSection: FC<NotesRemainingSectionProps> = ({ remaining }) => {
	const { search, onSearchChange, page, totalPages, paginated, goToPage } = usePagedSearch(
		remaining,
		{ perPage: POSTS_PER_PAGE, matches: matchesPost }
	);

	return (
		<>
			<BlurFade delay={BLUR_FADE_DELAY * 8} className="border-t border-border pt-8 mt-8 block">
				<span className="section-label">[ All ]</span>
				<h2 className="font-bold text-3xl mb-8 tracking-tighter">All Notes & Papers</h2>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 10} className="flex w-full items-center mb-8 gap-2">
				<Input
					type="text"
					placeholder="Search notes & papers..."
					value={search}
					onChange={onSearchChange}
				/>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 12}>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
					{paginated.length > 0 ? (
						paginated.map((post, id) => (
							<BlurFade key={post.slug} delay={BLUR_FADE_DELAY * 2 + id * 0.05}>
								<NoteCard {...post} />
							</BlurFade>
						))
					) : (
						<BlurFade delay={BLUR_FADE_DELAY * 12} className="col-span-1 md:col-span-2">
							<p className="text-muted-foreground text-center py-8">
								No notes or papers found. Check back later!
							</p>
						</BlurFade>
					)}
				</div>
			</BlurFade>

			{totalPages > 1 && (
				<BlurFade delay={BLUR_FADE_DELAY * 14} className="pb-12 md:pb-0">
					<PaginationControls page={page} totalPages={totalPages} onPageChange={goToPage} />
				</BlurFade>
			)}
		</>
	);
};

export { NotesRemainingSection };
