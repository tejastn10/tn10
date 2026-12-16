import { ImageResponse } from "next/og";

import { LOGO_10, LOGO_TN } from "@/components/icons/logo-paths";
import { DATA } from "@/data/resume";

const INK = "#22221f";
const PAPER = "#f2eee7";
const MUTE = "#5f5d58";

// ? Emoji would be fetched from a CDN at render time; titles read fine without them
const stripEmoji = (text: string): string =>
	text.replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}/gu, "").trim();

const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="36" fill="${INK}"/><path d="${LOGO_TN}" fill="${PAPER}"/><path d="${LOGO_10}" fill="${PAPER}"/></svg>`
).toString("base64")}`;

// ? Paper card: the mark and handle on top, the title big and tight, the host at the foot
export const GET = (request: Request): ImageResponse => {
	const title = stripEmoji(new URL(request.url).searchParams.get("title") ?? DATA.name).slice(
		0,
		140
	);

	return new ImageResponse(
		<div
			style={{
				height: "100%",
				width: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: "64px 72px",
				backgroundColor: PAPER,
				color: INK,
			}}
		>
			<div style={{ display: "flex", alignItems: "center", gap: 18 }}>
				{/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain <img> */}
				<img src={LOGO_SRC} width={56} height={56} alt="" />
				<div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: "-0.07em" }}>
					{DATA.logoName}
				</div>
			</div>
			<div
				style={{
					display: "flex",
					fontSize: title.length > 60 ? 64 : 84,
					fontWeight: 800,
					lineHeight: 1.02,
					letterSpacing: "-0.05em",
					maxWidth: 1000,
				}}
			>
				{title}
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					borderTop: `2px solid ${INK}`,
					paddingTop: 20,
					fontSize: 24,
					color: MUTE,
					letterSpacing: "0.06em",
					textTransform: "uppercase",
				}}
			>
				<span>{DATA.name}</span>
				<span>{new URL(DATA.url).host}</span>
			</div>
		</div>
	);
};
