import type { FC } from "react";

type WorkbenchPatchProps = { agents: readonly string[] };

const ROW_Y = [34, 110, 186];
const HUB = { x: 238, y: 62, size: 96 };

// ? The agents on the left patch into the workbench mark on the right; hovering the card sends a
// ? signal down each cable (.cable)
const WorkbenchPatch: FC<WorkbenchPatchProps> = ({ agents }) => (
	<svg
		viewBox="0 0 340 220"
		className="h-auto w-full overflow-visible"
		role="img"
		aria-label={`${agents.join(", ")} patched into the workbench`}
	>
		{agents.slice(0, ROW_Y.length).map((agent, index) => {
			const y = ROW_Y[index];
			const endY = HUB.y + 26 + index * 22;
			return (
				<g key={agent}>
					<path
						className="cable"
						d={`M132 ${y}C185 ${y} 185 ${endY} ${HUB.x} ${endY}`}
						fill="none"
						stroke="hsl(var(--muted-foreground))"
						strokeWidth="2"
					/>
					<rect
						x="2"
						y={y - 15}
						width="130"
						height="30"
						rx="15"
						fill="hsl(var(--background))"
						stroke="hsl(var(--foreground))"
					/>
					<text
						x="67"
						y={y + 4.5}
						textAnchor="middle"
						className="fill-foreground font-mono text-[11px]"
					>
						{agent}
					</text>
					<circle cx="132" cy={y} r="4" fill="hsl(var(--foreground))" />
					<circle cx={HUB.x} cy={endY} r="4" fill="hsl(var(--foreground))" />
				</g>
			);
		})}

		{/* Workbench "W" mark, from workbench/logo.svg */}
		<g
			transform={`translate(${HUB.x} ${HUB.y}) scale(${HUB.size / 200})`}
			className="transition-transform duration-700"
		>
			<rect width="200" height="200" rx="20" fill="hsl(var(--foreground))" />
			<path
				d="M55.12 164L19.28 50.08H51.12L76.4 137.76H61.68L86.64 50.08H113.04L138 137.76H123.44L148.72 50.08H180.24L144.4 164H117.84L92.88 76.48H106.64L81.68 164H55.12Z"
				fill="hsl(var(--card))"
			/>
			<path
				d="M92.2 142.8 66.8 168.2M43.2 45.8 17.8 71.2"
				stroke="hsl(var(--foreground))"
				strokeWidth="5"
			/>
			<rect x="131" y="47" width="69" height="47" fill="hsl(var(--foreground))" />
			<circle cx="155" cy="69" r="22" fill="hsl(var(--card))" />
			<path
				d="M181 37.5 162 60.5l2.5 18 16.5 8"
				stroke="hsl(var(--foreground))"
				strokeWidth="5"
				fill="none"
			/>
		</g>
		<text
			x={HUB.x + HUB.size / 2}
			y={HUB.y + HUB.size + 22}
			textAnchor="middle"
			className="fill-muted-foreground font-mono text-[10px] tracking-[0.08em]"
		>
			WORKBENCH
		</text>
	</svg>
);

export { WorkbenchPatch };
