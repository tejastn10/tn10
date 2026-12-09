// ? Black-and-white code: every token colour is a CSS variable set on `pre` in globals.css, so
// ? blocks follow the light, dark and book themes from the same ink as the text. Tokens are told
// ? apart by weight and tone, not hue: keywords bold, strings and numbers softer, comments faint
// ? and italic, punctuation recessed.
const monochrome = {
	name: "monochrome",
	type: "light" as const,
	colors: {
		"editor.foreground": "var(--code-ink)",
		"editor.background": "var(--code-bg)",
	},
	tokenColors: [
		{
			scope: ["comment", "punctuation.definition.comment", "string.comment"],
			settings: { foreground: "var(--code-faint)", fontStyle: "italic" },
		},
		{
			scope: ["keyword", "storage", "storage.type", "storage.modifier", "variable.language"],
			settings: { foreground: "var(--code-ink)", fontStyle: "bold" },
		},
		{
			scope: ["keyword.operator", "punctuation", "meta.brace", "meta.delimiter"],
			settings: { foreground: "var(--code-quiet)", fontStyle: "" },
		},
		{
			scope: [
				"string",
				"constant.numeric",
				"constant.language",
				"constant.character",
				"markup.inline.raw",
			],
			settings: { foreground: "var(--code-soft)" },
		},
		{
			scope: ["entity.name.function", "support.function", "entity.name.type", "support.type"],
			settings: { foreground: "var(--code-ink)" },
		},
		{
			scope: ["markup.heading", "markup.bold"],
			settings: { foreground: "var(--code-ink)", fontStyle: "bold" },
		},
		{
			scope: ["markup.italic"],
			settings: { fontStyle: "italic" },
		},
	],
};

export { monochrome };
