import { EmojiText } from "@/components/ui/EmojiText";
import type { TocEntry } from "@/utils/rehype";
import { cx } from "@/utils/tailwind";

type TableOfContentsProps = {
	entries: TocEntry[];
};

// ? Rendered outside <article> so it isn't pulled in when the post is imported into Medium
const TableOfContents = ({ entries }: TableOfContentsProps) => (
	<details className="group/toc mb-10 rounded-card border border-border text-[0.95rem]">
		<summary className="label flex cursor-pointer list-none items-center justify-between px-5 py-4 [&::-webkit-details-marker]:hidden">
			<span>Contents · {entries.length}</span>
			<span
				aria-hidden="true"
				className="text-base transition-transform duration-300 group-open/toc:rotate-45"
			>
				+
			</span>
		</summary>
		<nav aria-label="Table of contents" className="px-5 pb-5">
			<ol className="grid gap-2 border-l border-border">
				{entries.map((entry) => (
					<li key={entry.id} className={cx("-ml-px", entry.depth === 3 && "pl-4")}>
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
	</details>
);

export { TableOfContents };
