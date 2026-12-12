import { forwardRef, type HTMLAttributes } from "react";

import { cx } from "@/utils/tailwind";

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
	({ className, children, ...props }, ref) => (
		<div
			ref={ref}
			className={cx("bg-card text-card-foreground border border-border", className)}
			{...props}
		>
			{children}
		</div>
	)
);
Card.displayName = "Card";

export { Card };
