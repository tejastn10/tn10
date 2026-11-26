import { notFound } from "next/navigation";
import type { JSX } from "react";

import { BlurFade } from "@/components/animated/BlurFade";
import { Icons } from "@/components/icons/Icons";
import { READING_STATUS_LABEL, READING_STATUS_RIBBON } from "@/constants/book";
import { BLUR_FADE_DELAY } from "@/constants/ui";
import { getBook, getBooks } from "@/data/book";
import { formatShortDate } from "@/utils/date";
import { cx } from "@/utils/tailwind";

type BookProps = {
	params: Promise<{ slug: string }>;
};

export const generateStaticParams = async (): Promise<{ slug: string }[]> => {
	const books = await getBooks();
	return books.map((book) => ({ slug: book.slug }));
};

const Book = async ({ params }: BookProps): Promise<JSX.Element> => {
	const slug = (await params).slug;
	const book = await getBook(slug);

	if (!book) {
		notFound();
	}

	const { metadata, source } = book;
	const { title, author, category, readingStatus, publishedDate, finishedOn, description } =
		metadata;

	const formattedFinishedDate = finishedOn ? formatShortDate(finishedOn) : null;

	return (
		<section className="relative pb-16">
			{/* A hardcover: ridged spine, page edges and a status ribbon, matching BookCard */}
			<BlurFade delay={BLUR_FADE_DELAY}>
				<header className="relative mt-4 mb-8 pt-6 pr-2 sm:mt-0">
					<span
						aria-hidden="true"
						className="absolute top-[calc(1.5rem+8px)] right-0 bottom-2 left-5 border border-border bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,hsl(var(--border))_2px,hsl(var(--border))_3px)]"
					/>
					<span
						aria-hidden="true"
						className={cx(
							"absolute top-0 right-12 z-[5] h-16 w-4 [clip-path:polygon(0_0,50%_6px,100%_0,100%_100%,0_100%)]",
							READING_STATUS_RIBBON[readingStatus]
						)}
					/>

					<div className="relative z-10 flex border border-border bg-card">
						<span aria-hidden="true" className="relative w-4 shrink-0 border-r border-border">
							{["top-3", "top-4", "bottom-3", "bottom-4"].map((ridge) => (
								<span key={ridge} className={cx("absolute inset-x-0 h-px bg-border", ridge)} />
							))}
						</span>

						<div className="flex-1 p-6 pr-10">
							<p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
								{category}
							</p>
							<h1 className="mt-3 max-w-[650px] text-4xl font-bold tracking-tighter">{title}</h1>
							<p className="mt-2 font-mono text-xs tracking-wide text-muted-foreground">
								by {author}
							</p>

							<div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
								<span className={cx(readingStatus === "completed" && "text-foreground")}>
									{readingStatus === "reading"
										? "Currently Reading"
										: READING_STATUS_LABEL[readingStatus]}
								</span>
								<span className="flex items-center gap-4">
									{publishedDate && (
										<span className="inline-flex items-center gap-1.5">
											<Icons.calendar className="size-3" /> {publishedDate}
										</span>
									)}
									{formattedFinishedDate && (
										<span className="inline-flex items-center gap-1.5">
											<Icons.check className="size-3" /> Finished {formattedFinishedDate}
										</span>
									)}
								</span>
							</div>
						</div>
					</div>
				</header>
			</BlurFade>

			{description && (
				<BlurFade delay={BLUR_FADE_DELAY * 3.5}>
					<p className="text-sm text-muted-foreground mb-8 leading-relaxed">{description}</p>
				</BlurFade>
			)}

			<BlurFade delay={BLUR_FADE_DELAY * 4}>
				<article
					className="prose max-w-none leading-[1.5] w-full"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: Safe compiled MDX content
					dangerouslySetInnerHTML={{ __html: source }}
				/>
			</BlurFade>
		</section>
	);
};

export default Book;
