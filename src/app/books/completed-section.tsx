"use client";

import type { FC } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { BOOKS_PER_PAGE } from "@/constants/book";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { BookCard, type BookCardProps } from "@/containers/BookCard";
import { usePagedSearch } from "@/hooks/usePagedSearch";

type CompletedSectionProps = {
	completed: BookCardProps[];
};

const matchesBook = (book: BookCardProps, query: string): boolean =>
	book.title.toLowerCase().includes(query);

const CompletedSection: FC<CompletedSectionProps> = ({ completed }) => {
	const { search, onSearchChange, page, totalPages, paginated, goToPage } = usePagedSearch(
		completed,
		{ perPage: BOOKS_PER_PAGE, matches: matchesBook }
	);

	return (
		<>
			<BlurFade delay={BLUR_FADE_DELAY * 8} className="border-t border-border pt-8 mt-8 block">
				<span className="section-label">[ Completed ]</span>
				<h2 className="font-bold text-3xl mb-8 tracking-tighter">Completed Books</h2>
			</BlurFade>

			<BlurFade delay={BLUR_FADE_DELAY * 10} className="flex w-full items-center mb-8 gap-2">
				<Input type="text" placeholder="Search books..." value={search} onChange={onSearchChange} />
			</BlurFade>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				{paginated.length > 0 ? (
					paginated.map((book, index) => (
						<BlurFade key={book.slug} delay={BLUR_FADE_DELAY * 12 + index * 0.05}>
							<BookCard {...book} />
						</BlurFade>
					))
				) : (
					<BlurFade delay={BLUR_FADE_DELAY * 12} className="col-span-1 md:col-span-2">
						<p className="text-muted-foreground text-center py-8">
							No completed books yet. Check back later!
						</p>
					</BlurFade>
				)}
			</div>

			{totalPages > 1 && (
				<BlurFade delay={BLUR_FADE_DELAY * 14} className="pb-12 md:pb-0">
					<PaginationControls page={page} totalPages={totalPages} onPageChange={goToPage} />
				</BlurFade>
			)}
		</>
	);
};

export { CompletedSection };
