const graphemes = new Intl.Segmenter("en", { granularity: "grapheme" });

// ? Emoji presentation: a pictograph that is emoji by default, or forced to be with U+FE0F.
// ? Text-default symbols used in diagrams (▶, ←) don't match.
const emojiGrapheme = /\p{Extended_Pictographic}(?:\u{FE0F}|\u{200D})|\p{Emoji_Presentation}/u;

export { emojiGrapheme, graphemes };
