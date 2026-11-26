"use client";

import Link from "next/link";
import { type FC, type MouseEvent, useState } from "react";
import { Icons } from "@/components/icons/Icons";
import { MotionDiv } from "@/components/motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";

import { cx } from "@/utils/tailwind";

type CourseCardProps = {
	href?: string;
	title: string;
	period: string;
	logoUrl: string;
	altText: string;
	subtitle?: string;
	location?: string;
	description?: string;
	badges?: readonly string[];
};

// ? A diploma: double-ruled frame, a seal behind the logo that turns on hover, and a
// ? transcript-style dotted leader between the school and its dates
const CourseCard: FC<CourseCardProps> = ({
	href,
	badges,
	period,
	logoUrl,
	altText,
	subtitle,
	location,
	description,
	title,
}) => {
	const [isExpanded, setIsExpanded] = useState(false);
	const classOf = period.match(/(\d{4})\s*$/)?.[1];

	const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
		if (description) {
			e.preventDefault();
			setIsExpanded(!isExpanded);
		}
	};

	return (
		<Link
			target="_blank"
			href={href || "#"}
			rel="noopener noreferrer"
			className="group block border border-border bg-card p-1 transition-colors duration-300 hover:border-foreground/40"
			onClick={handleClick}
		>
			<div className="flex gap-5 border border-border/70 p-5">
				{/* Seal: a dashed diamond behind the logo */}
				<div className="relative grid size-14 shrink-0 place-items-center">
					<span
						aria-hidden="true"
						className="absolute inset-1 rotate-45 border border-dashed border-muted-foreground/50 transition-transform duration-700 ease-out group-hover:rotate-[135deg]"
					/>
					<Avatar className="relative size-9 border border-border bg-muted-background dark:bg-foreground">
						<AvatarImage src={logoUrl} alt={altText} className="object-contain" />
						<AvatarFallback className="font-mono text-xs">{altText[0]}</AvatarFallback>
					</Avatar>
				</div>

				<div className="min-w-0 flex-1">
					<div className="flex items-baseline gap-2">
						<h3 className="flex min-w-0 items-center gap-1.5 text-sm font-semibold leading-snug">
							<span className="truncate">{title}</span>
							{badges && badges.length > 0 && (
								<span className="inline-flex shrink-0 gap-1">
									{badges.map((badge) => (
										<Badge variant="secondary" className="text-[10px]" key={badge}>
											{badge}
										</Badge>
									))}
								</span>
							)}
						</h3>
						<span
							aria-hidden="true"
							className="hidden min-w-6 flex-1 translate-y-[-3px] border-b border-dotted border-muted-foreground/40 sm:block"
						/>
						<span className="hidden shrink-0 font-mono text-xs tabular-nums text-muted-foreground sm:inline">
							{period}
						</span>
					</div>

					{subtitle && (
						<p className="mt-1.5 text-xs italic leading-snug text-muted-foreground">{subtitle}</p>
					)}

					<div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/70 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
						<span className="flex flex-wrap items-center gap-x-4 gap-y-1">
							{location && (
								<span className="inline-flex items-center gap-1.5">
									{Icons.location()}
									{location}
								</span>
							)}
							<span className="tabular-nums sm:hidden">{period}</span>
						</span>
						{classOf && (
							<span className="-rotate-3 border border-foreground/60 px-1.5 py-0.5 text-foreground transition-transform duration-300 group-hover:rotate-0">
								Class of {classOf}
							</span>
						)}
					</div>

					{description && (
						<MotionDiv
							initial={{ opacity: 0, height: 0 }}
							animate={{
								opacity: isExpanded ? 1 : 0,
								height: isExpanded ? "auto" : 0,
							}}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="overflow-hidden text-xs leading-relaxed text-muted-foreground sm:text-sm"
						>
							<p className="pt-3">{description}</p>
						</MotionDiv>
					)}

					{description && (
						<Icons.chevron
							className={cx(
								"mt-2 size-3.5 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100",
								isExpanded ? "rotate-90" : "rotate-0"
							)}
						/>
					)}
				</div>
			</div>
		</Link>
	);
};

export { CourseCard };
