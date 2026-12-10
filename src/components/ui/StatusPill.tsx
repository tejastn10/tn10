import type { FC } from "react";

import { READING_STATUS_LABEL, type ReadingStatus } from "@/constants/book";
import { cx } from "@/utils/tailwind";

// ? Reading status as a pill: filled ink when finished, outlined otherwise
const StatusPill: FC<{ status?: ReadingStatus; className?: string }> = ({ status, className }) =>
	status ? (
		<span
			className={cx(
				"tag",
				status === "completed" && "border-foreground bg-foreground text-background",
				className
			)}
		>
			{READING_STATUS_LABEL[status]}
		</span>
	) : null;

export { StatusPill };
