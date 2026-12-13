import type { FC } from "react";

import { Reveal } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { PageIntro } from "@/components/ui/PageIntro";
import { SectionHead } from "@/components/ui/SectionHead";
import { ResumeCard } from "@/containers/ResumeCard";
import { DATA } from "@/data/resume";
import { formatDuration } from "@/utils/date";
import { cx } from "@/utils/tailwind";

export const metadata = {
	title: "Work",
	description:
		"A journey through code, coffee, and countless commits. Here's where pixels meet purpose, and where I've spent my days building digital experiences that (hopefully) don't break when you need them most.",
};

const Work: FC = () => {
	return (
		<div className="page-mid">
			<PageIntro
				kicker="Work"
				aside="2021 — now"
				title="Where I've *worked.*"
				sub={metadata.description}
			/>

			<Reveal y={10} className="kicker label border-t border-border pt-3">
				<span>Experience</span>
				<span>{DATA.work.length} companies</span>
			</Reveal>

			{/* Career line: a track down the left with a station per company; the current one pulses */}
			<div className="relative pt-8 pb-4 pl-10">
				<span aria-hidden="true" className="absolute top-14 bottom-14 left-[15px] w-px bg-border" />

				<div className="flex flex-col gap-6">
					{DATA.work.map((work, index) => {
						const current = work.end === "Present";

						return (
							<Reveal key={work.company} delay={index * 0.08} className="relative">
								<span
									aria-hidden="true"
									className="absolute top-[34px] -left-[30px] grid size-[11px] place-items-center"
								>
									{current && (
										<span className="absolute inset-0 animate-ping bg-foreground/40 motion-reduce:animate-none" />
									)}
									<span
										className={cx(
											"relative size-full border",
											current ? "border-foreground bg-foreground" : "border-border bg-card"
										)}
									/>
								</span>
								{current && (
									<span className="label absolute top-[54px] -left-[38px] text-[9px] text-foreground">
										NOW
									</span>
								)}

								<ResumeCard
									logoUrl={work.logoUrl}
									location={work.location}
									altText={work.company}
									company={work.company}
									href={work.href}
									start={work.start}
									end={work.end}
									duration={formatDuration(work.start, work.end)}
									roles={work.roles}
									expanded={true}
								/>
							</Reveal>
						);
					})}
				</div>
			</div>

			<section className="pt-[clamp(4rem,9vw,7rem)]">
				<SectionHead kicker="Résumé" aside="PDF" title="The whole *picture.*" />
				<Reveal>
					<p className="mt-6 max-w-[52ch] text-muted-foreground">
						Everything in one place: roles, impact, and the stack behind it. Download the PDF or
						open it in your browser.
					</p>
					<div className="mt-7 flex flex-wrap gap-3">
						<a href="/resume.pdf" download="Tejas Nikhar - Resume.pdf" className="pill">
							Download PDF
							<span className="disc">
								<Arrow direction="down" />
							</span>
						</a>
						<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="pill ghost">
							View online
							<span className="disc">
								<Arrow />
							</span>
						</a>
					</div>
				</Reveal>
			</section>
		</div>
	);
};

export default Work;
