"use client";

import { type CSSProperties, useId, useState } from "react";

import { EmojiText } from "@/components/ui/EmojiText";
import type { TocEntry } from "@/utils/rehype";
import { cx } from "@/utils/tailwind";

type TableOfContentsProps = {
	entries: TocEntry[];
};

// ? Rendered outside <article> so it isn't pulled in when the post is imported into Medium
const TableOfContents = ({ entries }: TableOfContentsProps) => {
	const [open, setOpen] = useState(false);
	const panelId = useId();

	return (
		<div className="mb-10 rounded-card border border-border text-[0.95rem]">
			<button
				type="button"
				onClick={() => setOpen((value) => !value)}
				aria-expanded={open}
				aria-controls={panelId}
				className="label flex w-full cursor-pointer items-center justify-between px-5 py-4"
			>
				<span>Contents · {entries.length}</span>
				<span
					aria-hidden="true"
					className={cx(
						"text-base transition-transform duration-[450ms] ease-[var(--ease-out-expo)]",
						open && "rotate-45"
					)}
				>
					+
				</span>
			</button>
			<div id={panelId} className="toc-panel" data-open={open} inert={!open}>
				<div>
					<nav aria-label="Table of contents" className="px-5 pb-5">
						<ol className="grid gap-2 border-l border-border">
							{entries.map((entry, index) => (
								<li
									key={entry.id}
									className={cx("-ml-px", entry.depth === 3 && "pl-4")}
									style={{ "--i": index } as CSSProperties}
								>
									<a
										href={`#${entry.id}`}
										className="block border-l border-transparent pl-4 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
									>
										<EmojiText text={entry.text} />
									</a>
								</li>
							))}
						</ol>
					</nav>
				</div>
			</div>
		</div>
	);
};

export { TableOfContents };
