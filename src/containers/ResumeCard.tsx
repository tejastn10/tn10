"use client";

import Link from "next/link";
import { type FC, type MouseEvent, useState } from "react";
import { BlurFade } from "@/components/animated/BlurFade";
import { Icons } from "@/components/icons/Icons";
import { MotionDiv } from "@/components/motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { RoleCard } from "@/components/ui/RoleCard";

import { BLUR_FADE_DELAY } from "@/constants/ui";

import { cx } from "@/utils/tailwind";

type ResumeCardProps = {
	logoUrl: string;
	location: string;
	altText: string;
	company: string;
	href?: string;
	start: string;
	end: string;
	/** e.g. "1y 7m", computed on the server so it can't differ between server and client */
	duration?: string;
	expanded?: boolean;
	roles: readonly {
		title: string;
		start: string;
		end?: string;
		description: readonly string[];
	}[];
};

const ResumeCard: FC<ResumeCardProps> = ({
	logoUrl,
	location,
	altText,
	company,
	href,
	start,
	end,
	duration,
	roles,
	expanded,
}) => {
	const [isExpanded, setIsExpanded] = useState(expanded ?? false);

	const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
		if (roles.length > 0) {
			e.preventDefault();
			setIsExpanded(!isExpanded);
		}
	};

	return (
		<Link
			target="_blank"
			href={href || "#"}
			rel="noopener noreferrer"
			className="block"
			onClick={handleClick}
		>
			<Card className="group rounded-card p-5 transition-colors duration-300 hover:border-foreground sm:p-7">
				{/* Header: logo + company info + period */}
				<div className="flex items-start gap-4">
					<Avatar className="size-12 shrink-0 rounded-xl border border-border bg-background">
						<AvatarImage src={logoUrl} alt={altText} className="object-contain" />
						<AvatarFallback className="text-xs font-mono">{altText[0]}</AvatarFallback>
					</Avatar>

					<div className="flex-1 min-w-0">
						<div className="flex items-start justify-between gap-2 flex-wrap">
							<h3 className="inline-flex items-center gap-2 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] leading-none font-extrabold tracking-[-0.06em]">
								{company}
								<Icons.chevron
									className={cx(
										"size-4 opacity-40 transition-all duration-300 ease-out group-hover:opacity-100",
										isExpanded ? "rotate-90" : "rotate-0"
									)}
								/>
							</h3>
							{/* Departure-board chips: start → end, then how long */}
							<span className="label flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 tabular-nums">
								<span className="rounded-full border border-border bg-background px-2.5 py-1 whitespace-nowrap text-foreground">
									{start}
								</span>
								→
								<span className="rounded-full border border-border bg-background px-2.5 py-1 whitespace-nowrap text-foreground">
									{end}
								</span>
								{duration && <span className="pl-1 whitespace-nowrap">{duration}</span>}
							</span>
						</div>

						{location && (
							<p className="label mt-2 inline-flex items-center gap-1.5 normal-case tracking-[0.02em]">
								{Icons.location()}
								{location}
							</p>
						)}
					</div>
				</div>

				{/* Roles — aligned with company name, single left border */}
				{roles.length > 0 && (
					<MotionDiv
						initial={{ opacity: 0, height: 0 }}
						animate={{
							opacity: isExpanded ? 1 : 0,
							height: isExpanded ? "auto" : 0,
						}}
						transition={{
							duration: 0.7,
							ease: [0.16, 1, 0.3, 1],
						}}
						className="overflow-hidden"
					>
						<div className="mt-5 flex gap-4 pl-[21px] sm:pl-0">
							{/* Spacer matching the avatar column; dropped on phones so roles get the width */}
							<div className="hidden size-12 shrink-0 sm:block" />
							<div className="flex-1 border-l border-border pl-4">
								{roles.map((role, index) => (
									<BlurFade key={role.title} delay={BLUR_FADE_DELAY * 15 + index * 0.05}>
										<RoleCard
											index={index}
											title={role.title}
											dates={`${role.start} - ${role.end ?? "Present"}`}
											description={role.description}
										/>
									</BlurFade>
								))}
							</div>
						</div>
					</MotionDiv>
				)}
			</Card>
		</Link>
	);
};

export { ResumeCard };
