import { type ChangeEvent, useMemo, useState } from "react";

type PagedSearchOptions<T> = {
	perPage: number;
	/** Called with an already lowercased, trimmed query. Define it outside the component so the
	 *  filter isn't recomputed on every render. */
	matches: (item: T, query: string) => boolean;
};

// ? Search box + client-side pagination over a static list, shared by the list sections
const usePagedSearch = <T>(items: readonly T[], { perPage, matches }: PagedSearchOptions<T>) => {
	const [search, setSearch] = useState("");
	const [page, setPage] = useState(1);

	const query = search.trim().toLowerCase();
	const filtered = useMemo(
		() => (query ? items.filter((item) => matches(item, query)) : items),
		[items, query, matches]
	);

	const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
	const paginated = filtered.slice((page - 1) * perPage, page * perPage);

	const onSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
		setSearch(e.target.value);
		setPage(1);
	};

	const goToPage = (next: number): void => {
		if (next >= 1 && next <= totalPages) setPage(next);
	};

	return { search, onSearchChange, page, totalPages, paginated, goToPage };
};

export { usePagedSearch };
