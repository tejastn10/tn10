import { Fragment } from "react";

import { emojiGrapheme, graphemes } from "@/utils/emoji";

type EmojiTextProps = {
	text: string;
};

// ? Same treatment as rehypeEmoji, for text React renders directly (post titles, cards)
const EmojiText = ({ text }: EmojiTextProps) => {
	if (!emojiGrapheme.test(text)) {
		return text;
	}

	return Array.from(graphemes.segment(text), ({ segment, index }) =>
		emojiGrapheme.test(segment) ? (
			<span key={index} className="emoji">
				{segment}
			</span>
		) : (
			<Fragment key={index}>{segment}</Fragment>
		)
	);
};

export { EmojiText };
