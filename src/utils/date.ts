const formatDate = (date: string, onlyDate?: boolean): string => {
	// ! Return error if the date is invalid
	if (!date) {
		return "Invalid date";
	}

	// ? Try to create a valid date
	const targetDate = new Date(date);
	// ? Check for invalid date
	if (Number.isNaN(targetDate.getTime())) {
		return "Invalid date";
	}

	const currentDate = new Date();
	const timeDifference = Math.abs(currentDate.getTime() - targetDate.getTime());
	const daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

	// ? Get the full date in a readable format
	const fullDate = new Intl.DateTimeFormat("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric",
	}).format(targetDate);

	// ? Return only the date if the onlyDate flag is set
	if (onlyDate) {
		return fullDate;
	}

	// * Determine the appropriate label based on the difference in time
	if (daysAgo < 1) {
		return "Today";
	} else if (daysAgo < 7) {
		return `${fullDate} (${daysAgo}d ago)`;
	} else if (daysAgo < 30) {
		const weeksAgo = Math.floor(daysAgo / 7);
		return `${fullDate} (${weeksAgo}w ago)`;
	} else if (daysAgo < 365) {
		const monthsAgo = Math.floor(daysAgo / 30);
		return `${fullDate} (${monthsAgo}mo ago)`;
	} else {
		const yearsAgo = Math.floor(daysAgo / 365);
		return `${fullDate} (${yearsAgo}y ago)`;
	}
};

type ShortDateOptions = {
	day?: boolean;
	weekday?: boolean;
};

// ? "Oct 2026", "Oct 16, 2026" or "Fri, Oct 16, 2026"
const formatShortDate = (
	date: string,
	{ day = true, weekday = false }: ShortDateOptions = {}
): string =>
	new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "short",
		...(day && { day: "numeric" }),
		...(weekday && { weekday: "short" }),
	}).format(new Date(date));

const MONTHS = [
	"january",
	"february",
	"march",
	"april",
	"may",
	"june",
	"july",
	"august",
	"september",
	"october",
	"november",
	"december",
];

// ? "May 2025" → months since year 0; "Present" (or anything unparseable) → `now`
const toMonthIndex = (label: string, now: Date): number => {
	const [month, year] = label.trim().toLowerCase().split(/\s+/);
	const m = MONTHS.indexOf(month);
	const y = Number(year);
	if (m === -1 || Number.isNaN(y)) return now.getFullYear() * 12 + now.getMonth();
	return y * 12 + m;
};

// ? "May 2025" → "Present" becomes "1y 7m"; counts both end months, like a CV does
const formatDuration = (start: string, end: string, now: Date = new Date()): string => {
	const months = Math.max(1, toMonthIndex(end, now) - toMonthIndex(start, now) + 1);
	const years = Math.floor(months / 12);
	const rest = months % 12;
	return [years && `${years}y`, rest && `${rest}m`].filter(Boolean).join(" ");
};

const getCurrentYear = (): number => {
	const currentDate = new Date();
	const currentYear = currentDate.getFullYear();
	return currentYear;
};

export { formatDate, formatDuration, formatShortDate, getCurrentYear };
