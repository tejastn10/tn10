import Link from "next/link";
import type { FC } from "react";
import { Icons } from "@/components/icons/Icons";
import { DATA } from "@/data/resume";

const action =
	"inline-flex items-center gap-2 border border-border bg-background px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:border-foreground/40 hover:text-foreground";

const initials = DATA.name
	.split(" ")
	.map((part) => part[0])
	.join("");

// ? A postcard: the message and how to reply on the left; a perforated stamp, a postmark and
// ? the address on the right. On hover the stamp straightens and the postmark slides across.
const ContactPostcard: FC = () => (
	<div className="group grid border border-border bg-card sm:grid-cols-[1fr_auto]">
		<div className="flex flex-col justify-between gap-6 p-6">
			<div className="space-y-3">
				<p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
					Postcard · reply wanted
				</p>
				<p className="leading-relaxed text-muted-foreground md:text-base">
					X is the fastest way to reach me — send a message there and I&apos;ll respond as soon as
					possible. Prefer email? Write to me instead.
				</p>
			</div>
			<div className="flex flex-wrap gap-2">
				<Link
					href={DATA.contact.social.X.url}
					target="_blank"
					rel="noopener noreferrer"
					className={action}
				>
					<Icons.X className="size-3" /> Send on X ↗
				</Link>
				<Link href={`mailto:${DATA.contact.email}`} className={action}>
					{Icons.email({ className: "size-3" })} Write an email ↗
				</Link>
			</div>
		</div>

		<div className="relative border-t border-border p-6 sm:w-64 sm:border-t-0 sm:border-l">
			<div className="flex items-start justify-between">
				{/* Postmark: a ring with wavy cancellation lines that slide on hover */}
				<div aria-hidden="true" className="relative mt-2 h-12 w-24 overflow-hidden">
					<span className="absolute top-0 left-0 grid size-12 place-items-center rounded-full border border-muted-foreground/60 font-mono text-[8px] uppercase leading-tight tracking-[0.1em] text-muted-foreground">
						<span className="text-center">
							BLR
							<br />
							{new Date().getFullYear()}
						</span>
					</span>
					<svg
						aria-hidden="true"
						viewBox="0 0 120 48"
						className="absolute top-0 left-10 h-12 w-28 transition-transform duration-700 ease-out group-hover:-translate-x-3"
					>
						{[14, 24, 34].map((y) => (
							<path
								key={y}
								d={`M0 ${y} q7.5 -5 15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0`}
								fill="none"
								className="stroke-muted-foreground/60"
								strokeWidth={1}
							/>
						))}
					</svg>
				</div>

				{/* Stamp: a dashed border reads as perforation */}
				<div
					aria-hidden="true"
					className="shrink-0 rotate-3 border-2 border-dashed border-muted-foreground/60 bg-background p-1 transition-transform duration-500 ease-out group-hover:rotate-0"
				>
					<div className="grid size-14 place-items-center border border-border">
						<span className="text-lg font-bold tracking-tight">{initials}</span>
						<span className="-mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
							Post
						</span>
					</div>
				</div>
			</div>

			<dl className="mt-6 space-y-2 font-mono text-xs">
				<div className="flex gap-2 border-b border-dotted border-muted-foreground/40 pb-1">
					<dt className="text-muted-foreground">To</dt>
					<dd className="text-foreground">{DATA.name}</dd>
				</div>
				<div className="border-b border-dotted border-muted-foreground/40 pb-1 text-muted-foreground">
					{DATA.location}
				</div>
				<div className="border-b border-dotted border-muted-foreground/40 pb-1 text-muted-foreground">
					{DATA.contact.social.X.url.replace(/^https?:\/\//, "")}
				</div>
			</dl>
		</div>
	</div>
);

export { ContactPostcard };
