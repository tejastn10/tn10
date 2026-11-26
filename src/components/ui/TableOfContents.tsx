import { EmojiText } from "@/components/ui/EmojiText";
import type { TocEntry } from "@/utils/rehype";
import { cx } from "@/utils/tailwind";

type TableOfContentsProps = {
	entries: TocEntry[];
};

// ? Rendered outside <article> so it isn't pulled in when the post is imported into Medium
const TableOfContents = ({ entries }: TableOfContentsProps) => (
	<details className="mb-8 border border-border text-sm">
		<summary className="cursor-pointer px-4 py-3 section-label mb-0!">Contents</summary>
		<nav aria-label="Table of contents" className="px-4 pb-4">
			<ol className="space-y-1.5">
				{entries.map((entry) => (
					<li key={entry.id} className={cx(entry.depth === 3 && "pl-4")}>
						<a
							href={`#${entry.id}`}
							className="text-muted-foreground hover:text-foreground transition-colors"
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
