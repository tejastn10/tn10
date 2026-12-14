"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { type FC, type ReactNode, useEffect, useRef, useState } from "react";

import { Icons } from "@/components/icons/Icons";
import {
	DARK_PALETTE,
	DARK_STROKE,
	GRID_PADDING,
	GRID_ROWS,
	LABEL_FONT_FAMILY,
	LEVEL_COUNT,
	LIGHT_PALETTE,
	LIGHT_STROKE,
	STROKE_WIDTH,
	SUBLABEL_FONT_SIZE,
	SUBLABEL_FONT_WEIGHT,
	SUBLABEL_LETTER_SPACING,
	SUBLABEL_OPACITY,
	SUBLABEL_Y,
	TILE_HALF_WIDTH,
	TILE_QUARTER_HEIGHT,
	TOOLTIP_OFFSET_X,
	TOOLTIP_OFFSET_Y,
	TOTAL_LABEL_FILL,
	TOTAL_LABEL_FONT_SIZE,
	TOTAL_LABEL_FONT_WEIGHT,
	TOTAL_LABEL_OPACITY,
	TOTAL_LABEL_Y,
	WALL_HEIGHTS,
} from "@/constants/github";
import type { Contribution, ContributionData } from "@/data/github";
import { formatShortDate, getCurrentYear } from "@/utils/date";
import {
	applyRelativeLevels,
	fetchContributions,
	getContributionStats,
	groupIntoWeeks,
} from "@/utils/github";
import { cx } from "@/utils/tailwind";

type TooltipState = {
	contribution: Contribution;
	x: number;
	y: number;
};

const PROFILE = "tejastn10";

// ? Commit positions on the branch glyph: [x, y], in the order they light up on hover
const BRANCH_COMMITS = [
	[1, 8],
	[7, 8],
	[13, 2],
	[19, 2],
	[25, 8],
	[31, 8],
] as const;

// ? A tiny git graph (main line plus a branch that merges back), drawn in pixel commits
const BranchGlyph: FC = () => (
	<svg viewBox="0 0 34 11" className="h-3 w-9 shrink-0" aria-hidden="true">
		<path
			d="M2.5 9.5 H32.5 M8.5 9.5 C11 9.5 11 3.5 14.5 3.5 H20.5 C24 3.5 24 9.5 26.5 9.5"
			fill="none"
			className="stroke-muted-foreground/50"
			strokeWidth={1}
		/>
		{BRANCH_COMMITS.map(([x, y], i) => (
			<rect
				key={`${x}-${y}`}
				x={x}
				y={y}
				width={3}
				height={3}
				className="fill-border transition-colors duration-300 group-hover:fill-foreground"
				style={{ transitionDelay: `${i * 70}ms` }}
			/>
		))}
	</svg>
);

type WeeklyPulseProps = {
	/** Contributions per week; null for weeks that haven't happened yet */
	weeks: (number | null)[];
	currentWeek: number;
};

// ? One pixel bar per week of the year: a different view of the same data than the skyline
const WeeklyPulse: FC<WeeklyPulseProps> = ({ weeks, currentWeek }) => {
	const peak = Math.max(1, ...weeks.map((w) => w ?? 0));
	const peakWeek = weeks.indexOf(peak);

	return (
		<div>
			<div className="flex h-7 items-end gap-px" aria-hidden="true">
				{weeks.map((count, i) => (
					<span
						key={i}
						className={cx(
							"flex-1 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100",
							count === null
								? "h-px bg-border"
								: i === currentWeek
									? "scale-y-90 bg-foreground"
									: "scale-y-75 bg-muted-foreground/40"
						)}
						style={
							count === null
								? undefined
								: {
										height: `${Math.max(4, (count / peak) * 100)}%`,
										transitionDelay: `${i * 6}ms`,
									}
						}
					/>
				))}
			</div>
			<div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
				<span>Weekly pulse</span>
				{peakWeek >= 0 && (
					<span>
						Peak {peak}/wk · Wk {String(peakWeek + 1).padStart(2, "0")}
					</span>
				)}
			</div>
		</div>
	);
};

type ActivityFrameProps = {
	year: number;
	pulse?: WeeklyPulseProps;
	children?: ReactNode;
};

// ? Its own look (not the project cards' terminal): a git branch glyph, a repo-style
// ? breadcrumb, and the weekly pulse above the skyline
const ActivityFrame: FC<ActivityFrameProps> = ({ year, pulse, children }) => (
	<div className="group relative overflow-hidden rounded-card border border-border bg-card transition-colors duration-300 hover:border-foreground/40">
		<div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
			<BranchGlyph />
			<span className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
				<span className="truncate text-foreground">{PROFILE}</span>
				<span className="text-muted-foreground/50">/</span>
				<span className="truncate">Contributions</span>
				<span className="text-muted-foreground/50">/</span>
				<span>{year}</span>
			</span>
			<Link
				href={`https://github.com/${PROFILE}`}
				target="_blank"
				rel="noopener noreferrer"
				className="ml-auto inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors duration-200 hover:text-foreground"
			>
				{Icons.github()} Profile →
			</Link>
		</div>

		<div className="space-y-4 p-6">
			{pulse ? (
				<WeeklyPulse {...pulse} />
			) : (
				<div className="h-[46px] font-mono text-[11px] text-muted-foreground">
					fetching contributions…
				</div>
			)}
			{children}
		</div>
	</div>
);

const GitHubContributions: FC = () => {
	const { resolvedTheme: theme } = useTheme();
	const year = getCurrentYear();
	const [mounted, setMounted] = useState(false);
	const [data, setData] = useState<ContributionData | null>(null);
	const [tooltip, setTooltip] = useState<TooltipState | null>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		setMounted(true);
		// Ignore a response that lands after unmount (or after `year` changes)
		let cancelled = false;
		fetchContributions(PROFILE, year)
			.then((raw) => {
				if (!cancelled) setData(applyRelativeLevels(raw));
			})
			.catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [year]);

	if (!mounted || !data) {
		return (
			<ActivityFrame year={year}>
				<div className="aspect-[3/1] w-full" />
			</ActivityFrame>
		);
	}

	const isDark = theme === "dark";
	const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
	const weekColumns = groupIntoWeeks(data.contributions);
	const cols = weekColumns.length;

	const TW = TILE_HALF_WIDTH;
	const TH = TILE_QUARTER_HEIGHT;
	const originX = GRID_ROWS * TW + GRID_PADDING;
	const originY = GRID_PADDING + WALL_HEIGHTS[LEVEL_COUNT] + TH;
	const svgW = (cols + GRID_ROWS) * TW + GRID_PADDING * 2;
	const svgH = originY + (cols + GRID_ROWS - 1) * TH + GRID_PADDING;

	const tiles = weekColumns
		.flatMap((week, col) => week.map((c, row) => ({ col, row, c })))
		.sort((a, b) => a.col + a.row - (b.col + b.row));

	const total = data.total[year] ?? 0;
	const stats = getContributionStats(data.contributions);

	// Weekly totals for the pulse; weeks entirely in the future stay empty
	const today = new Date().toISOString().slice(0, 10);
	const pulse: WeeklyPulseProps = {
		weeks: weekColumns.map((week) =>
			week[0].date > today ? null : week.reduce((sum, day) => sum + day.count, 0)
		),
		currentWeek: weekColumns.findIndex((week) => week.some((day) => day.date === today)),
	};
	const statCells = [
		{ label: "Total", value: total.toLocaleString() },
		{ label: "Active days", value: stats.activeDays },
		{
			label: "Longest streak",
			value: `${stats.longestStreak}d`,
			note: stats.currentStreak > 0 ? `current ${stats.currentStreak}d` : undefined,
		},
		{
			label: "Best day",
			value: stats.bestDay?.count ?? 0,
			note: stats.bestDay ? formatShortDate(stats.bestDay.date) : undefined,
		},
	];
	const stroke = isDark ? DARK_STROKE : LIGHT_STROKE;

	const handleMouseEnter = (e: React.MouseEvent, c: Contribution) => {
		const rect = containerRef.current?.getBoundingClientRect();
		if (!rect) return;
		setTooltip({ contribution: c, x: e.clientX - rect.left, y: e.clientY - rect.top });
	};

	return (
		<ActivityFrame year={year} pulse={pulse}>
			<div ref={containerRef} className="relative space-y-4">
				<div className="w-full overflow-x-auto">
					<svg
						viewBox={`0 0 ${svgW} ${svgH}`}
						width="100%"
						xmlns="http://www.w3.org/2000/svg"
						aria-label={`${total} contributions in ${year}`}
					>
						<g textAnchor="end" fontFamily={LABEL_FONT_FAMILY}>
							<text
								x={svgW - GRID_PADDING}
								y={TOTAL_LABEL_Y}
								fontSize={TOTAL_LABEL_FONT_SIZE}
								fontWeight={TOTAL_LABEL_FONT_WEIGHT}
								fill={TOTAL_LABEL_FILL}
								opacity={TOTAL_LABEL_OPACITY}
							>
								{total.toLocaleString()}
							</text>
							<text
								x={svgW - GRID_PADDING}
								y={SUBLABEL_Y}
								fontSize={SUBLABEL_FONT_SIZE}
								fontWeight={SUBLABEL_FONT_WEIGHT}
								fill={palette[LEVEL_COUNT][0]}
								opacity={SUBLABEL_OPACITY}
								letterSpacing={SUBLABEL_LETTER_SPACING}
							>
								{`CONTRIBUTIONS · ${year}`}
							</text>
						</g>

						{tiles.map(({ col, row, c }) => {
							const gx = originX + (col - row) * TW;
							const gy = originY + (col + row) * TH;
							const wh = WALL_HEIGHTS[c.level];
							const ty = gy - wh;
							const [topC, rightC, leftC] = palette[c.level];

							const topFace = `${gx},${ty - TH} ${gx + TW},${ty} ${gx},${ty + TH} ${gx - TW},${ty}`;
							const rightWall = `${gx},${ty + TH} ${gx + TW},${ty} ${gx + TW},${gy} ${gx},${gy + TH}`;
							const leftWall = `${gx - TW},${ty} ${gx},${ty + TH} ${gx},${gy + TH} ${gx - TW},${gy}`;

							return (
								<g
									key={`${col}-${row}`}
									className="gh-tile"
									role="button"
									aria-label={`${c.count} contribution${c.count !== 1 ? "s" : ""} on ${c.date}`}
									cursor="pointer"
									onMouseEnter={(e) => handleMouseEnter(e, c)}
									onMouseLeave={() => setTooltip(null)}
								>
									{wh > 0 && (
										<>
											<polygon
												points={leftWall}
												fill={leftC}
												stroke={stroke}
												strokeWidth={STROKE_WIDTH}
											/>
											<polygon
												points={rightWall}
												fill={rightC}
												stroke={stroke}
												strokeWidth={STROKE_WIDTH}
											/>
										</>
									)}
									<polygon
										points={topFace}
										fill={topC}
										stroke={stroke}
										strokeWidth={STROKE_WIDTH}
									/>
								</g>
							);
						})}
					</svg>
				</div>

				{tooltip && (
					<div
						className="absolute z-10 pointer-events-none rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-xs whitespace-nowrap shadow-lg"
						style={{ left: tooltip.x + TOOLTIP_OFFSET_X, top: tooltip.y - TOOLTIP_OFFSET_Y }}
					>
						<p className="font-semibold text-foreground">
							{tooltip.contribution.count === 0
								? "No contributions"
								: `${tooltip.contribution.count} contribution${tooltip.contribution.count !== 1 ? "s" : ""}`}
						</p>
						<p className="text-muted-foreground">
							{formatShortDate(tooltip.contribution.date, { weekday: true })}
						</p>
					</div>
				)}

				<div className="flex items-center gap-2">
					<span className="font-mono text-xs text-muted-foreground">Less</span>
					<div className="flex items-center gap-0.5">
						{Array.from({ length: LEVEL_COUNT + 1 }, (_, level) => level).map((level) => (
							<span
								key={level}
								style={{ backgroundColor: palette[level][0] }}
								className="block w-2.5 h-2.5"
							/>
						))}
					</div>
					<span className="font-mono text-xs text-muted-foreground">More</span>
				</div>
			</div>

			{/* Stats strip: 1px dividers, like the bento grid */}
			<dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
				{statCells.map(({ label, value, note }) => (
					<div key={label} className="bg-card px-4 py-3">
						<dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
							{label}
						</dt>
						<dd className="mt-1 font-display text-2xl font-extrabold tracking-[-0.05em]">
							{value}
						</dd>
						{note && (
							<dd className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
								{note}
							</dd>
						)}
					</div>
				))}
			</dl>
		</ActivityFrame>
	);
};

export { GitHubContributions };
