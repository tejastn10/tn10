import type { JSX } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { SectionHead } from "@/components/ui/SectionHead";
import { BookCard } from "@/containers/BookCard";
import { getBooks } from "@/data/book";
import { CompletedSection } from "./completed-section";
import { ReadingXP } from "./reading-xp";

export const metadata = {
	title: "Books",
	description:
		"Not everything on this site is what it seems. Here lies a quiet corner of books I've loved, am exploring, or might someday open. You weren't really supposed to find this… or were you?",
};

const BooksPage = async (): Promise<JSX.Element> => {
	const books = await getBooks();

	const currentlyReading = books
		.filter((book) => book.metadata.readingStatus === "reading")
		.map((book) => ({
			...book.metadata,
			slug: book.slug,
		}));

	const completed = books
		.filter((book) => book.metadata.readingStatus === "completed")
		.sort((a, b) => {
			const dateA = a.metadata.finishedOn ? new Date(a.metadata.finishedOn) : new Date(0);
			const dateB = b.metadata.finishedOn ? new Date(b.metadata.finishedOn) : new Date(0);
			return dateB.getTime() - dateA.getTime();
		})
		.map((book) => ({
			...book.metadata,
			slug: book.slug,
		}));

	const toRead = books
		.filter((book) => book.metadata.readingStatus === "to-read")
		.map((book) => ({
			...book.metadata,
			slug: book.slug,
		}));

	const currentYear = new Date().getFullYear();
	const lastYear = currentYear - 1;

	// Oldest first, so each shelf fills left to right through the year
	const shelfFor = (year: number) =>
		completed
			.filter((book) => book.finishedOn?.startsWith(String(year)))
			.reverse()
			.map(({ slug, title, author, finishedOn }) => ({ slug, title, author, finishedOn }));

	return (
		<div>
			<PageIntro
				kicker="Books · psst"
				aside={`${completed.length} finished`}
				title="A quiet *shelf.*"
				sub={metadata.description}
			/>

			<Reveal>
				<p className="label border-t border-border pt-3">Reading progress</p>
				<ReadingXP
					lastYear={lastYear}
					lastYearBooks={shelfFor(lastYear)}
					currentYear={currentYear}
					currentYearBooks={shelfFor(currentYear)}
				/>
			</Reveal>

			<section className="pt-[clamp(4rem,9vw,7rem)]">
				<SectionHead
					kicker="Now"
					aside={`${currentlyReading.length}`}
					title="On the *nightstand.*"
				/>
				<div className="mt-[clamp(1.75rem,4vw,2.5rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
					{currentlyReading.length > 0 ? (
						currentlyReading.map((book, index) => (
							<Reveal key={book.slug} delay={(index % 2) * 0.1} className="h-full">
								<BookCard {...book} index={index} />
							</Reveal>
						))
					) : (
						<p className="py-10 text-center text-muted-foreground md:col-span-2">
							I'm not currently reading any books. Check back later!
						</p>
					)}
				</div>
			</section>

			<CompletedSection completed={completed} />

			<section className="pt-[clamp(4rem,9vw,7rem)]">
				<SectionHead kicker="Up next" aside={`${toRead.length}`} title="The *pile.*" />
				<div className="mt-[clamp(1.75rem,4vw,2.5rem)] grid grid-cols-1 gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(2.25rem,5vw,4rem)] md:grid-cols-2">
					{toRead.length > 0 ? (
						toRead.map((book, index) => (
							<Reveal key={book.slug} delay={(index % 2) * 0.1} className="h-full">
								<BookCard {...book} index={index} />
							</Reveal>
						))
					) : (
						<p className="py-10 text-center text-muted-foreground md:col-span-2">
							No books in the reading list. Check back later!
						</p>
					)}
				</div>
			</section>
		</div>
	);
};

export default BooksPage;
