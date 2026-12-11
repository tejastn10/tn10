import type { Metadata } from "next";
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

export const generateMetadata = async ({ params }: BookProps): Promise<Metadata | undefined> => {
	const book = await getBook((await params).slug);
	if (!book) {
		return undefined;
	}

	const { title, author, description } = book.metadata;
	const url = `/books/${book.slug}`;
	return {
		title: `${title} by ${author}`,
		description,
		alternates: { canonical: url },
		// ? A page's openGraph replaces the layout's whole object, so the site image is repeated here
		openGraph: {
			title: `${title} by ${author}`,
			description,
			url,
			images: [{ url: "/og", width: 1200, height: 630, alt: title }],
		},
	};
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
		<section className="relative">
			{/* A hardcover: banded spine, page edges and a status ribbon, like the book on its card */}
			<BlurFade delay={BLUR_FADE_DELAY} inView={false}>
				<header className="relative mt-[clamp(1rem,3vw,2.5rem)] mb-10 pt-7 pr-2.5">
					<span
						aria-hidden="true"
						className="absolute top-[calc(1.75rem+9px)] right-0 bottom-2.5 left-6 rounded-r-card border border-border bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,hsl(var(--border))_2px,hsl(var(--border))_3px)]"
					/>
					<span
						aria-hidden="true"
						className={cx(
							"absolute top-0 right-14 z-[5] h-20 w-5 [clip-path:polygon(0_0,50%_7px,100%_0,100%_100%,0_100%)]",
							READING_STATUS_RIBBON[readingStatus]
						)}
					/>

					<div className="relative z-10 flex overflow-hidden rounded-l-md rounded-r-card border border-border bg-card">
						<span
							aria-hidden="true"
							className="relative w-5 shrink-0 border-r border-border bg-tone"
						>
							{["top-3", "top-4", "bottom-3", "bottom-4"].map((band) => (
								<span key={band} className={cx("absolute inset-x-0 h-px bg-foreground/25", band)} />
							))}
						</span>

						<div className="flex-1 p-[clamp(1.4rem,4vw,2.75rem)] pr-12">
							<p className="label">{category}</p>
							<h1 className="display mt-3 max-w-[18ch] text-[clamp(2.4rem,6vw,4.25rem)]">
								{title}
							</h1>
							<p className="mt-3 text-lg text-muted-foreground">by {author}</p>

							<div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
								<span
									className={cx(
										"tag",
										readingStatus === "completed" &&
											"border-foreground bg-foreground text-background"
									)}
								>
									{readingStatus === "reading"
										? "Currently reading"
										: READING_STATUS_LABEL[readingStatus]}
								</span>
								<span className="label flex flex-wrap items-center gap-4">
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
				<BlurFade delay={BLUR_FADE_DELAY * 3}>
					<p className="lead mb-10 max-w-[32em] text-muted-foreground">{description}</p>
				</BlurFade>
			)}

			<BlurFade delay={BLUR_FADE_DELAY * 4}>
				<article
					className="prose w-full max-w-none"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: Safe compiled MDX content
					dangerouslySetInnerHTML={{ __html: source }}
				/>
			</BlurFade>
		</section>
	);
};

export default Book;
