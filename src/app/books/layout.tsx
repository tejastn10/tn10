import type { ReactNode } from "react";

// ? The easter-egg shelf keeps its own cream page whatever the site theme is
export default function BooksLayout({ children }: { children: ReactNode }) {
	return (
		<div className="book-theme bg-background text-foreground">
			{/* Full-bleed paper behind the header and the column */}
			<div className="book-theme fixed inset-0 -z-10 bg-background" />
			<div className="page-mid">{children}</div>
		</div>
	);
}
