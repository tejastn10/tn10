"use client";

import { useEffect, useRef } from "react";

import { CLIPBOARD_COPY_DELAY } from "@/constants/ui";

type ArticleContentProps = {
	html: string;
	className?: string;
};

const ArticleContent = ({ html, className }: ArticleContentProps) => {
	const ref = useRef<HTMLElement>(null);

	useEffect(() => {
		const article = ref.current;
		if (!article) return;

		// ? The button goes in the block's header strip (see rehypeArticle), outside the scrolling pre
		const blocks = article.querySelectorAll<HTMLElement>(".code-block");

		for (const block of blocks) {
			const pre = block.querySelector("pre");
			if (!pre || block.querySelector(".copy-btn")) continue;

			const btn = document.createElement("button");
			btn.className = "copy-btn";
			btn.textContent = "copy";
			btn.setAttribute("aria-label", "Copy code");

			btn.addEventListener("click", async () => {
				const code = pre.querySelector("code");
				const text = code?.innerText ?? pre.innerText;
				try {
					await navigator.clipboard.writeText(text);
					btn.textContent = "copied";
					btn.dataset.state = "copied";
				} catch {
					btn.textContent = "failed";
					btn.dataset.state = "failed";
				}
				setTimeout(() => {
					btn.textContent = "copy";
					delete btn.dataset.state;
				}, CLIPBOARD_COPY_DELAY);
			});

			block.appendChild(btn);
		}
	}, [html]);

	return (
		<article
			ref={ref}
			className={className}
			// biome-ignore lint/security/noDangerouslySetInnerHtml: Safe compiled MDX content
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
};

export { ArticleContent };
