"use client";

import type { FC } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { SectionHead } from "@/components/ui/SectionHead";
import { POSTS_PER_PAGE } from "@/constants/blog";
import { PostCover } from "@/containers/PostCover";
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
		<section className="pt-[clamp(4rem,9vw,7rem)]">
			<SectionHead kicker="Archive" aside={`${remaining.length} more`} title="Everything *else.*" />

			<Reveal className="mt-[clamp(1.75rem,4vw,2.5rem)] mb-4 max-w-md">
				<Input
					type="text"
					placeholder="Search the archive…"
					value={search}
					onChange={onSearchChange}
				/>
			</Reveal>

			<div className="mt-4 grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
				{paginated.length > 0 ? (
					paginated.map((post, index) => <PostCover key={post.slug} post={post} index={index} />)
				) : (
					<p className="py-10 text-center text-muted-foreground md:col-span-2">
						Nothing matches that. Try another word?
					</p>
				)}
			</div>

			{totalPages > 1 && (
				<PaginationControls
					page={page}
					totalPages={totalPages}
					onPageChange={goToPage}
					className="mt-12"
				/>
			)}
		</section>
	);
};

export { RemainingSection };
