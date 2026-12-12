import type { FC } from "react";

import { cx } from "@/utils/tailwind";

// ? Drawn previews for the featured projects: each one is what the tool looks like in use, in ink
// ? on the card. They lean or scale a touch when the card is hovered (.preview .vis).

const Terminal: FC = () => (
	<div className="vis w-[74%] -rotate-[4deg] rounded-[0.7rem] border border-border bg-background shadow-[0_26px_50px_rgb(0_0_0/0.14)]">
		<div className="flex items-center gap-1.5 border-b border-border px-3 py-2.5 font-mono text-[11px] text-muted-foreground">
			<i className="size-2 rounded-full bg-border" />
			<i className="size-2 rounded-full bg-border" />
			<i className="size-2 rounded-full bg-border" />
			<span className="ml-2">slate present talk.md</span>
		</div>
		<div className="px-[9%] pt-[11%] pb-[10%]">
			<p className="label">Postgres, part 2</p>
			<b className="mt-2.5 block font-display text-[clamp(1.4rem,3.4vw,3rem)] leading-[0.94] font-extrabold tracking-[-0.075em]">
				Why = NULL never works
				<span className="ml-1 inline-block h-[0.8em] w-[0.42em] translate-y-[0.08em] bg-foreground animate-caret" />
			</b>
		</div>
		<div className="flex justify-between border-t border-border px-3 py-2.5 font-mono text-[11px] text-muted-foreground">
			<span>03 / 12</span>
			<span>← →</span>
		</div>
	</div>
);

const SPARK = [22, 30, 26, 40, 34, 48, 44, 38, 58, 66, 52, 74, 70, 86, 80, 100];

const ShortLink: FC = () => (
	<div className="vis w-[76%]">
		<p className="label">tn10.link</p>
		<b className="mt-1.5 mb-3 block font-display text-[clamp(4rem,11vw,9.5rem)] leading-[0.85] font-extrabold tracking-[-0.075em]">
			/s2
		</b>
		<p className="label flex justify-between">
			<span>301 → github.com/rivetron/…</span>
			<span>2.4k</span>
		</p>
		<div className="mt-5 flex h-[clamp(2.25rem,5vw,4rem)] items-end gap-1">
			{SPARK.map((height, index) => (
				<i
					key={index}
					className={cx(
						"flex-1 origin-bottom bg-foreground transition-transform duration-700 ease-out-expo group-hover:scale-y-110",
						index < 8 && "opacity-45"
					)}
					style={{ height: `${height}%`, transitionDelay: `${index * 25}ms` }}
				/>
			))}
		</div>
	</div>
);

const NODES = [
	{ label: "api", x: 50, y: 4 },
	{ label: "blog", x: 88, y: 24 },
	{ label: "www", x: 96, y: 60 },
	{ label: "workbench", x: 74, y: 92 },
	{ label: "cdn", x: 32, y: 94 },
	{ label: "mail", x: 6, y: 66 },
	{ label: "status", x: 10, y: 28 },
	{ label: "grove", x: 50, y: 30 },
];

const SubdomainGraph: FC = () => (
	<div className="vis relative aspect-square h-[84%]">
		<span className="absolute inset-0 rounded-full border border-border" />
		<span className="absolute inset-[22%] rounded-full border border-dashed border-border animate-spin-slow" />
		<span className="absolute top-1/2 left-1/2 grid aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-foreground p-2 text-center font-mono text-[clamp(0.55rem,1.1vw,0.8rem)] leading-tight font-semibold text-background">
			tejastn10
			<br />
			.com
		</span>
		{NODES.map((node, index) => (
			<span
				key={node.label}
				className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground bg-background px-2 py-0.5 font-mono text-[clamp(0.55rem,1vw,0.75rem)] whitespace-nowrap transition-transform duration-500 ease-out-expo group-hover:scale-110"
				style={{ left: `${node.x}%`, top: `${node.y}%`, transitionDelay: `${index * 30}ms` }}
			>
				{node.label}
			</span>
		))}
	</div>
);

const LOG_LINES = [
	{ level: "INFO", text: "export.render ok 212ms" },
	{ level: "WARN", text: "retry 2/3 · timeout" },
	{ level: "ERR", text: "S3 PutObject denied" },
	{ level: "INFO", text: "cold start 840ms" },
];

const Radar: FC = () => (
	<div className="vis grid w-[82%] grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-[6%]">
		<div className="relative aspect-square">
			<span className="absolute inset-0 rounded-full border border-border" />
			<span className="absolute inset-[18%] rounded-full border border-border" />
			<span className="absolute inset-[36%] rounded-full border border-border" />
			<span className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,hsl(var(--foreground)/0.28),transparent_22%)] [animation-duration:5s]" />
			<span className="absolute top-[28%] left-[64%] size-2 bg-foreground" />
			<span className="absolute top-[62%] left-[30%] size-2 bg-foreground opacity-60" />
			<span className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center font-display text-[clamp(1.2rem,2.5vw,2rem)] font-extrabold">
				λ
			</span>
		</div>
		<ul className="grid gap-2">
			{LOG_LINES.map((line) => (
				<li
					key={line.text}
					className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[clamp(0.55rem,0.95vw,0.72rem)] whitespace-nowrap"
				>
					<span
						className={cx(
							"rounded-full px-1.5",
							line.level === "ERR" ? "bg-foreground text-background" : "text-muted-foreground"
						)}
					>
						{line.level}
					</span>
					<span className="truncate">{line.text}</span>
				</li>
			))}
		</ul>
	</div>
);

const CommitGraph: FC = () => (
	<svg viewBox="0 0 420 200" className="vis h-auto w-[86%] overflow-visible" aria-hidden="true">
		<g fill="none" stroke="currentColor" strokeWidth="3">
			<path d="M20 130H400" />
			<path d="M120 130C150 130 150 60 180 60H290C320 60 320 130 350 130" />
		</g>
		{[20, 70, 120, 230, 350, 400].map((x) => (
			<circle
				key={x}
				cx={x}
				cy="130"
				r="9"
				className="fill-background"
				stroke="currentColor"
				strokeWidth="3"
			/>
		))}
		{[180, 235, 290].map((x) => (
			<circle key={x} cx={x} cy="60" r="9" fill="currentColor" />
		))}
		<rect x="368" y="150" width="58" height="24" rx="12" fill="currentColor" />
		<text
			x="397"
			y="166"
			textAnchor="middle"
			className="fill-background font-mono text-[12px] font-semibold"
		>
			HEAD
		</text>
		<text x="20" y="166" className="fill-muted-foreground font-mono text-[13px] font-semibold">
			main
		</text>
		<text x="180" y="36" className="fill-muted-foreground font-mono text-[13px] font-semibold">
			feature/s2
		</text>
	</svg>
);

const Monogram: FC<{ title: string }> = ({ title }) => (
	<b className="vis font-display text-[clamp(5rem,14vw,12rem)] leading-none font-extrabold tracking-[-0.1em]">
		{title.slice(0, 2).toLowerCase()}
		<span className="pxd" />
	</b>
);

const PREVIEWS: Record<string, FC> = {
	Slate: Terminal,
	Tether: ShortLink,
	Cortex: SubdomainGraph,
	"AWS-Lambda-Radar": Radar,
	GitGrove: CommitGraph,
};

const ProjectPreview: FC<{ title: string }> = ({ title }) => {
	const Preview = PREVIEWS[title];
	return Preview ? <Preview /> : <Monogram title={title} />;
};

export { ProjectPreview };
