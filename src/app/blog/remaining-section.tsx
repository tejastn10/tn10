"use client";

import type { FC } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { getLogo } from "@/components/icons/Icons";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { POSTS_PER_PAGE } from "@/constants/blog";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { BlogCard } from "@/containers/BlogCard";
import { usePagedSearch } from "@/hooks/usePagedSearch";
import type { PostSummary } from "@/utils/blog";

type RemainingSectionProps = {
	/** Already sorted newest first */
	remaining: PostSummary[];
};

const matchesPost = (post: PostSummary, query: string): boolean =>
	post.title.toLowerCase().includes(query);

const RemainingSection: FC<RemainingSectionProps> = ({ remaining }) => {
	const { search, onSearchChange, page, totalPages, paginated, goToPage } = usePagedSearch(
		remaining,
		{ perPage: POSTS_PER_PAGE, matches: matchesPost }
	);

	return (
		<>
			<BlurFade delay={BLUR_FADE_DELAY * 8} className="border-t border-border pt-8 mt-8 block">
				<span className="section-label">[ All ]</span>
				<h2 className="font-bold text-3xl mb-8 tracking-tighter">Remaining Posts</h2>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 10} className="flex w-full items-center mb-8 gap-2">
				<Input type="text" placeholder="Search posts..." value={search} onChange={onSearchChange} />
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 12}>
				<div className="space-y-10">
					{paginated.length > 0 ? (
						paginated.map((post, id) => {
							const Icon = getLogo(post.about);

							return (
								<div key={post.slug} className="relative pl-18 group">
									<div className="absolute left-6 -translate-x-1/2 flex items-center justify-center w-10 h-10 bg-background border border-border transition-colors duration-300 group-hover:border-foreground/40">
										<Icon className="text-muted-foreground transition-colors duration-300 group-hover:text-foreground" />
									</div>

									<BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05}>
										<BlogCard
											slug={post.slug}
											title={post.title}
											description={post.description}
											publishedAt={post.publishedAt}
											readingTime={post.readingTime}
											readingStatus={post.readingStatus}
										/>
									</BlurFade>
								</div>
							);
						})
					) : (
						<BlurFade delay={BLUR_FADE_DELAY * 12} className="col-span-1 md:col-span-2">
							<p className="text-muted-foreground text-center py-8">
								No remaining posts yet. Check back later!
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

export { RemainingSection };
