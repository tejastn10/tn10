"use client";

import type { FC } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Input } from "@/components/ui/Input";
import { PaginationControls } from "@/components/ui/Pagination";
import { SectionHead } from "@/components/ui/SectionHead";
import { BOOKS_PER_PAGE } from "@/constants/book";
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
		<section className="pt-[clamp(4rem,9vw,7rem)]">
			<SectionHead
				kicker="Completed"
				aside={`${completed.length}`}
				title="Read *cover to cover.*"
			/>

			<Reveal className="mt-[clamp(1.75rem,4vw,2.5rem)] mb-8 max-w-md">
				<Input type="text" placeholder="Search books…" value={search} onChange={onSearchChange} />
			</Reveal>

			<div className="grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
				{paginated.length > 0 ? (
					paginated.map((book, index) => (
						<Reveal key={book.slug} delay={(index % 2) * 0.08} className="h-full">
							<BookCard {...book} index={index} />
						</Reveal>
					))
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
					className="mt-8"
				/>
			)}
		</section>
	);
};

export { CompletedSection };
