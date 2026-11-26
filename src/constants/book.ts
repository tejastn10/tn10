const BOOKS_PER_PAGE = 12;

// ? Single source for reading status: shared by books, book notes and papers
const READING_STATUS_LABEL = {
	reading: "Reading",
	completed: "Completed",
	"to-read": "To Read",
} as const;

type ReadingStatus = keyof typeof READING_STATUS_LABEL;

// ? Bookmark ribbon: solid when finished, half-tone while reading, faint still to read
const READING_STATUS_RIBBON: Record<ReadingStatus, string> = {
	completed: "bg-foreground",
	reading: "bg-muted-foreground/60",
	"to-read": "bg-border",
};

export { BOOKS_PER_PAGE, READING_STATUS_LABEL, READING_STATUS_RIBBON, type ReadingStatus };
