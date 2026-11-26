import { type ComponentProps, forwardRef, type MouseEvent } from "react";

import { type ButtonProps, buttonVariants } from "@/components/ui/Button";

import { cx } from "@/utils/tailwind";

import { Icons } from "../icons/Icons";

const Pagination = ({ className, ...props }: ComponentProps<"nav">) => (
	<nav
		aria-label="pagination"
		className={cx("mx-auto flex w-full justify-center", className)}
		{...props}
	/>
);
Pagination.displayName = "Pagination";

const PaginationContent = forwardRef<HTMLUListElement, ComponentProps<"ul">>(
	({ className, ...props }, ref) => (
		<ul
			ref={ref}
			className={cx("flex flex-row flex-wrap items-center justify-center gap-1", className)}
			{...props}
		/>
	)
);
PaginationContent.displayName = "PaginationContent";

const PaginationItem = forwardRef<HTMLLIElement, ComponentProps<"li">>(
	({ className, ...props }, ref) => <li ref={ref} className={cx("", className)} {...props} />
);
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = {
	isActive?: boolean;
} & Pick<ButtonProps, "size"> &
	ComponentProps<"a">;

const PaginationLink = ({ className, isActive, size = "icon", ...props }: PaginationLinkProps) => (
	<a
		aria-current={isActive ? "page" : undefined}
		className={cx(
			buttonVariants({
				variant: isActive ? "outline" : "ghost",
				size,
			}),
			className
		)}
		{...props}
	/>
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({ className, ...props }: ComponentProps<typeof PaginationLink>) => (
	<PaginationLink
		aria-label="Go to previous page"
		size="default"
		className={cx("gap-1 pl-2.5", className)}
		{...props}
	>
		<Icons.chevron className="h-4 w-4 rotate-180" />
		<span className="hidden sm:inline">Previous</span>
	</PaginationLink>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({ className, ...props }: ComponentProps<typeof PaginationLink>) => (
	<PaginationLink
		aria-label="Go to next page"
		size="default"
		className={cx("gap-1 pr-2.5", className)}
		{...props}
	>
		<span className="hidden sm:inline">Next</span>
		<Icons.chevron className="h-4 w-4" />
	</PaginationLink>
);
PaginationNext.displayName = "PaginationNext";

const PaginationEllipsis = ({ className, ...props }: ComponentProps<"span">) => (
	<span
		aria-hidden
		className={cx("flex h-9 w-9 items-center justify-center", className)}
		{...props}
	>
		<Icons.more className="h-4 w-4" />
		<span className="sr-only">More pages</span>
	</span>
);
PaginationEllipsis.displayName = "PaginationEllipsis";

type PaginationControlsProps = {
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
	className?: string;
};

// ? Previous / page numbers / next, wired to a page number (see usePagedSearch)
const PaginationControls = ({
	page,
	totalPages,
	onPageChange,
	className = "mt-6",
}: PaginationControlsProps) => {
	const go = (next: number) => (e: MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
		onPageChange(next);
	};

	return (
		<Pagination className={className}>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious href="#" onClick={go(page - 1)} />
				</PaginationItem>
				{Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
					<PaginationItem key={pageNumber}>
						<PaginationLink href="#" isActive={page === pageNumber} onClick={go(pageNumber)}>
							{pageNumber}
						</PaginationLink>
					</PaginationItem>
				))}
				<PaginationItem>
					<PaginationNext href="#" onClick={go(page + 1)} />
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
};

export {
	Pagination,
	PaginationContent,
	PaginationControls,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
};
