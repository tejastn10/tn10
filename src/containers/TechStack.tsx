import type { FC, ReactNode } from "react";
import { DATA } from "@/data/resume";

type TechStackProps = {
	rows: readonly {
		label: string;
		items: readonly { icon: ReactNode; name: string }[];
	}[];
};

const USER = DATA.name.split(" ")[0].toLowerCase();
const HANDLE = `${USER}@tn10`;

// ? neofetch's colour strip, in the site's greys
const SWATCHES = [
	"bg-foreground",
	"bg-foreground/80",
	"bg-foreground/60",
	"bg-foreground/45",
	"bg-foreground/30",
	"bg-foreground/20",
	"bg-foreground/10",
	"bg-border",
];

// ? The `</>` logo as pixel art, one string per row, `#` for a lit pixel (17 × 8). A blank
// ? column either side of the slash keeps the three glyphs apart
const LOGO = [
	"...##....##.##...",
	"..##.....##..##..",
	".##.....##....##.",
	"##......##.....##",
	"##.....##......##",
	".##....##.....##.",
	"..##..##.....##..",
	"...##.##....##...",
];

// ? All lit pixels as one path, so it stays a single shape (the boot intro traces it whole)
const LOGO_PATH = LOGO.flatMap((row, y) =>
	[...row].flatMap((pixel, x) => (pixel === "#" ? [`M${x} ${y}h1v1h-1z`] : []))
).join("");

const PixelLogo: FC = () => (
	<svg
		aria-hidden="true"
		viewBox={`0 0 ${LOGO[0].length} ${LOGO.length}`}
		shapeRendering="crispEdges"
		className="h-auto w-20 sm:w-32"
	>
		<path d={LOGO_PATH} className="fill-foreground/85" />
	</svg>
);

// ? The stack as a terminal running neofetch: a pixel logo on the left, one numbered key/value
// ? block per category on the right (dashed rules between them), the package count and the
// ? colour strip underneath
const TechStack: FC<TechStackProps> = ({ rows }) => {
	const packageCount = rows.reduce((sum, row) => sum + row.items.length, 0);

	return (
		<div className="border border-border bg-card font-mono">
			<div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
				<span aria-hidden="true" className="flex gap-1">
					{[0, 1, 2].map((light) => (
						<span key={light} className="size-2 bg-border" />
					))}
				</span>
				<span className="text-[11px] tracking-[0.08em] text-muted-foreground">{HANDLE}: ~</span>
			</div>

			<div className="p-5 sm:p-6">
				<p className="text-sm text-foreground/80">
					<span className="text-muted-foreground">$</span> neofetch --stack
				</p>

				<div className="mt-5 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
					<div className="sm:pt-1">
						<PixelLogo />
					</div>

					<div className="min-w-0">
						<p className="text-sm font-bold text-foreground">
							{USER}
							<span className="text-muted-foreground">@</span>tn10
						</p>
						<p aria-hidden="true" className="text-sm leading-none text-muted-foreground">
							{"─".repeat(HANDLE.length)}
						</p>

						<dl className="mt-3 divide-y divide-dashed divide-border border-b border-dashed border-border">
							{rows.map((row, index) => (
								<div key={row.label} className="grid gap-2 py-3 sm:grid-cols-[8.5rem_1fr] sm:gap-3">
									<dt className="flex items-baseline gap-2 text-sm font-semibold text-foreground">
										<span className="text-[10px] font-normal text-muted-foreground">
											{String(index + 1).padStart(2, "0")}
										</span>
										{row.label}
									</dt>
									<dd>
										<ul className="flex flex-wrap gap-x-4 gap-y-2">
											{row.items.map((item) => (
												<li
													key={item.name}
													className="inline-flex items-center gap-1.5 text-[13px] text-foreground/75 transition-colors duration-200 hover:text-foreground [&_svg]:size-4"
												>
													{item.icon}
													{item.name}
												</li>
											))}
										</ul>
									</dd>
								</div>
							))}
						</dl>

						<p className="mt-3 text-[13px] text-foreground/75">
							<span className="font-semibold text-foreground">Packages:</span> {packageCount} (
							{rows.length} groups)
						</p>

						<div aria-hidden="true" className="mt-4 flex">
							{SWATCHES.map((swatch) => (
								<span key={swatch} className={`h-4 w-6 ${swatch}`} />
							))}
						</div>
					</div>
				</div>

				<p className="mt-6 flex items-center gap-2 text-sm">
					<span className="text-muted-foreground">$</span>
					<span aria-hidden="true" className="h-4 w-2 animate-caret bg-foreground" />
				</p>
			</div>
		</div>
	);
};

export { TechStack };
