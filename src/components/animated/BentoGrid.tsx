import Link from "next/link";
import type { ElementType, FC, ReactNode } from "react";
import { slugify } from "@/utils/slug";
import { cx } from "@/utils/tailwind";

import { EmojiText } from "../ui/EmojiText";

type BentoGridProps = {
	children: ReactNode;
	className?: string;
};

type BentoCardProps = {
	variant: "project" | "post";
	className: string;
	Icon: ElementType;
	name: string;
	href: string;
	/** Project: one-line purpose. Post: category. */
	meta?: string;
	/** Project only: longer description */
	description?: string;
	/** Post only: formatted publish date */
	date?: string;
	/** Post only: issue number, from the post slug */
	issue?: string;
	cta: string;
};

const BentoGrid: FC<BentoGridProps> = ({ children, className }) => {
	return (
		/*
		 * gap-px + bg-border = thin 1px grid lines between every cell.
		 * Each card gets bg-card so the border color shows through the gap.
		 */
		<div
			className={cx(
				"grid w-full auto-rows-[22rem] grid-cols-3 gap-px bg-border border border-border",
				className
			)}
		>
			{children}
		</div>
	);
};

// ? Stretched link: covers the whole cell; internal pages open in place, external in a new tab
const CellLink: FC<{ href: string; children: ReactNode }> = ({ href, children }) =>
	href.startsWith("/") ? (
		<Link href={href} className="after:absolute after:inset-0">
			{children}
		</Link>
	) : (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="after:absolute after:inset-0"
		>
			{children}
		</a>
	);

const cellClass = (className: string): string =>
	cx(
		"group @container relative col-span-3 flex flex-col overflow-hidden bg-card",
		"transition-colors duration-300 hover:bg-accent/30",
		className
	);

// ? Featured project: a terminal window, matching ProjectCard
const ProjectCell: FC<BentoCardProps> = ({
	className,
	Icon,
	name,
	href,
	meta,
	description,
	cta,
}) => {
	const slug = slugify(name);
	return (
		<div className={cellClass(className)}>
			<Icon
				aria-hidden="true"
				className="pointer-events-none absolute -right-4 -bottom-4 size-32 text-foreground/[0.04] transition-all duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground/[0.08]"
			/>

			<div className="flex items-center gap-3 border-b border-border px-5 py-2.5">
				<span className="flex gap-1" aria-hidden="true">
					{[0, 1, 2].map((light) => (
						<span
							key={light}
							className="size-1.5 bg-border transition-colors duration-300 group-hover:bg-foreground"
							style={{ transitionDelay: `${light * 80}ms` }}
						/>
					))}
				</span>
				<span className="truncate font-mono text-[10px] tracking-[0.08em] text-muted-foreground">
					~/featured/{slug}
				</span>
			</div>

			<div className="flex flex-1 flex-col p-5">
				<h3 className="text-base font-semibold tracking-tight text-foreground">
					<CellLink href={href}>{name}</CellLink>
				</h3>
				{meta && (
					<p className="mt-1 truncate font-mono text-[11px] tracking-wide text-muted-foreground">
						{meta}
					</p>
				)}
				{description && (
					<p className="mt-2 line-clamp-3 max-w-lg text-xs leading-relaxed text-muted-foreground">
						{description}
					</p>
				)}

				<p className="mt-auto flex items-center gap-1.5 pt-3 font-mono text-[11px] text-muted-foreground">
					<span className="text-foreground">$</span>
					<span className="truncate">
						{cta.toLowerCase()} {slug}
					</span>
					<span
						aria-hidden="true"
						className="pointer-events-none h-3 w-1.5 shrink-0 bg-foreground opacity-0 group-hover:animate-caret"
					/>
					<span className="pointer-events-none ml-auto -translate-x-1 text-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 touch:translate-x-0 touch:opacity-100">
						→
					</span>
				</p>
			</div>
		</div>
	);
};

// ? Recent post: a zine issue, matching BlogCard
const PostCell: FC<BentoCardProps> = ({ className, Icon, name, href, meta, date, issue, cta }) => (
	<div className={cx(cellClass(className), "p-6")}>
		{issue && (
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -right-1 -bottom-5 select-none text-8xl font-bold leading-none text-foreground/[0.05] transition-colors duration-300 group-hover:text-foreground/[0.09]"
			>
				{issue}
			</span>
		)}

		<div className="flex items-baseline justify-between gap-3 border-b-[3px] border-double border-border pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
			<span className="flex min-w-0 items-center gap-1.5">
				<Icon className="size-3 shrink-0" />
				<span className="truncate">
					{issue ? `Issue № ${issue}` : "Article"}
					{meta && <span className="hidden @[22rem]:inline"> · {meta}</span>}
				</span>
			</span>
			{date && <span className="shrink-0">{date}</span>}
		</div>

		<h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-foreground">
			<CellLink href={href}>
				<span className="relative">
					<EmojiText text={name} />
					<span
						aria-hidden="true"
						className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-500 ease-out group-hover:w-full"
					/>
				</span>
			</CellLink>
		</h3>

		<span className="pointer-events-none mt-auto ml-auto -translate-x-1 font-mono text-[10px] uppercase tracking-[0.1em] text-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 touch:translate-x-0 touch:opacity-100">
			{cta} →
		</span>
	</div>
);

const BentoCard: FC<BentoCardProps> = (props) =>
	props.variant === "project" ? <ProjectCell {...props} /> : <PostCell {...props} />;

export { BentoCard, type BentoCardProps, BentoGrid };
