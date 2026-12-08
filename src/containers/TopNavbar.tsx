"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FC, useEffect, useState } from "react";

import { EASE } from "@/components/animated/Reveal";
import { Arrow } from "@/components/icons/Arrow";
import { Logo } from "@/components/icons/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { DATA } from "@/data/resume";
import { cx } from "@/utils/tailwind";

type NavLink = { href: string; label: string; external?: boolean };

const NAV_LINKS: NavLink[] = [
	{ href: "/work", label: "Work" },
	{ href: "/projects", label: "Projects" },
	{ href: "/blog", label: "Blog" },
	{ href: DATA.workbench.site, label: "Workbench", external: true },
];

const MENU_LINKS: NavLink[] = [{ href: "/", label: "Home" }, ...NAV_LINKS];

const isActive = (pathname: string, href: string): boolean =>
	href === "/" ? pathname === "/" : pathname.startsWith(href);

// ? Brand left, a floating pill of links in the middle, theme + "Let's talk" right. It tucks away
// ? while you scroll down and comes back as soon as you scroll up.
const TopNavbar: FC = () => {
	const pathname = usePathname();
	const isBooks = pathname.startsWith("/books");

	const { scrollY } = useScroll();
	const [hidden, setHidden] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	useMotionValueEvent(scrollY, "change", (y) => {
		const previous = scrollY.getPrevious() ?? 0;
		setScrolled(y > 8);
		setHidden(y > 160 && y > previous + 2);
		if (y < previous - 2) setHidden(false);
	});

	// Close the menu on navigation and on Escape
	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<motion.header
			className={cx("fixed inset-x-0 top-0 z-40", isBooks && "book-theme")}
			animate={{ y: hidden && !open ? "-110%" : "0%" }}
			transition={{ duration: 0.45, ease: EASE }}
		>
			<div
				className={cx(
					"absolute inset-0 -z-10 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
					scrolled || open
						? "border-border/70 bg-background/80 backdrop-blur-xl"
						: "border-transparent bg-transparent"
				)}
			/>

			<nav
				aria-label="Main"
				className="page grid grid-cols-[1fr_auto] items-center gap-3 py-3.5 md:grid-cols-[1fr_auto_1fr]"
			>
				<Link
					href="/"
					aria-label="tn10, home"
					className="group flex items-center gap-2.5 justify-self-start"
				>
					<Logo
						className="size-[30px] transition-transform duration-500 ease-out-expo group-hover:-rotate-6"
						rounded
					/>
					<span className="font-display text-[1.55rem] leading-none font-extrabold tracking-[-0.07em]">
						{DATA.logoName}
					</span>
				</Link>

				<ul className="hidden items-center gap-0.5 rounded-full border border-border bg-card/70 p-1 backdrop-blur md:flex">
					{NAV_LINKS.map((link) => {
						const active = !link.external && isActive(pathname, link.href);
						return (
							<li key={link.href} className="relative">
								{active && (
									<motion.span
										layoutId="nav-active"
										className="absolute inset-0 rounded-full bg-foreground"
										transition={{ type: "spring", stiffness: 420, damping: 36 }}
									/>
								)}
								<Link
									href={link.href}
									target={link.external ? "_blank" : undefined}
									rel={link.external ? "noopener noreferrer" : undefined}
									aria-current={active ? "page" : undefined}
									className={cx(
										"relative z-10 flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.8125rem] transition-colors duration-300",
										active ? "text-background" : "text-muted-foreground hover:text-foreground"
									)}
								>
									{link.label}
									{link.external && <Arrow className="size-3 opacity-60" />}
								</Link>
							</li>
						);
					})}
				</ul>

				<div className="flex items-center gap-2 justify-self-end">
					{!isBooks && <ThemeToggle />}
					<a href="#contact" className="pill hidden md:inline-flex">
						Let's talk
						<span className="disc">
							<Arrow />
						</span>
					</a>
					<button
						type="button"
						onClick={() => setOpen((value) => !value)}
						aria-expanded={open}
						aria-controls="site-menu"
						aria-label={open ? "Close menu" : "Open menu"}
						className="grid size-10 cursor-pointer place-items-center md:hidden"
					>
						<span className="relative block h-3 w-6">
							<span
								className={cx(
									"absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-300",
									open && "translate-y-[5.25px] rotate-45"
								)}
							/>
							<span
								className={cx(
									"absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-300",
									open && "-translate-y-[5.25px] -rotate-45"
								)}
							/>
						</span>
					</button>
				</div>
			</nav>

			<AnimatePresence>
				{open && (
					<motion.div
						id="site-menu"
						className="page pb-5 md:hidden"
						initial={{ opacity: 0, y: -12 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -12 }}
						transition={{ duration: 0.35, ease: EASE }}
					>
						<div className="rounded-card border border-border bg-background p-5 shadow-[0_22px_50px_rgb(0_0_0/0.14)]">
							<p className="label mb-2">Find your way</p>
							<motion.ul
								initial="hidden"
								animate="shown"
								transition={{ staggerChildren: 0.05, delayChildren: 0.05 }}
							>
								{MENU_LINKS.map((link, index) => (
									<motion.li
										key={link.href}
										variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }}
										transition={{ duration: 0.5, ease: EASE }}
									>
										<Link
											href={link.href}
											target={link.external ? "_blank" : undefined}
											rel={link.external ? "noopener noreferrer" : undefined}
											className="flex items-baseline justify-between border-b border-border py-3"
										>
											<span className="font-display text-2xl font-extrabold tracking-[-0.04em]">
												{link.label}
												{link.external && <Arrow className="ml-1 inline size-4 align-baseline" />}
											</span>
											<span className="label">{String(index + 1).padStart(2, "0")}</span>
										</Link>
									</motion.li>
								))}
							</motion.ul>
							<button
								type="button"
								onClick={() => {
									setOpen(false);
									document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
								}}
								className="pill mt-4 w-full justify-between"
							>
								Let's talk
								<span className="disc">
									<Arrow />
								</span>
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.header>
	);
};

export { TopNavbar };
