// ? "AWS-Lambda-Radar" → "aws-lambda-radar"
const slugify = (text: string): string =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

export { slugify };
