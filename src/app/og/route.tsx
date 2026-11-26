import { ImageResponse } from "next/og";

import { DATA } from "@/data/resume";

// ? Emoji would be fetched from a CDN at render time; titles read fine without them
const stripEmoji = (text: string): string =>
	text.replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}/gu, "").trim();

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
				padding: "72px",
				backgroundColor: "#000",
				color: "#fff",
				border: "1px solid #242424",
			}}
		>
			<div style={{ display: "flex", fontSize: 28, color: "#7a7a7a", letterSpacing: "0.08em" }}>
				TN10
			</div>
			<div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>
				{title}
			</div>
			<div style={{ display: "flex", fontSize: 28, color: "#7a7a7a" }}>
				{DATA.name} · {new URL(DATA.url).host}
			</div>
		</div>
	);
};
