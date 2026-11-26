import type { FC } from "react";
import { BootPixels } from "./BootPixels";

// ? Full-screen intro for the home page (rendered from app/page.tsx). The overlay is
// ? server-rendered in the background colour so it covers the page from the first paint;
// ? BootPixels then takes over drawing. Reduced-motion users skip it (handled in CSS).
const BootIntro: FC = () => (
	<div className="boot-intro" aria-hidden="true">
		<BootPixels />
	</div>
);

export { BootIntro };
