import "./globals.css";

import { GeistPixelSquare } from "geist/font/pixel";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SiteFooter } from "@/containers/SiteFooter";
import { TopNavbar } from "@/containers/TopNavbar";

import { DATA } from "@/data/resume";

import { cx } from "@/utils/tailwind";

// Display: the name, headings, numbers
const manrope = Manrope({
	subsets: ["latin"],
	variable: "--font-manrope",
	display: "swap",
});

// Text
const dmSans = DM_Sans({
	subsets: ["latin"],
	variable: "--font-dm-sans",
	display: "swap",
});

// Labels and code
const geistMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
	display: "swap",
});

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f2eee7" },
		{ media: "(prefers-color-scheme: dark)", color: "#151513" },
	],
};

export const metadata: Metadata = {
	metadataBase: new URL(DATA.url),
	title: {
		default: `${DATA.name} · ${DATA.logoName}`,
		template: `%s | ${DATA.name}`,
	},
	description: DATA.description,
	applicationName: DATA.logoName,
	alternates: {
		types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: `${DATA.name} — Blog` }] },
	},
	openGraph: {
		title: `${DATA.name}`,
		description: DATA.description,
		siteName: `${DATA.name}`,
		locale: "en_US",
		type: "website",
		images: [{ url: "/og", width: 1200, height: 630, alt: DATA.name }],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	twitter: {
		title: `${DATA.name}`,
		card: "summary_large_image",
		site: DATA.contact.social.X.url,
		images: ["/og"],
	},
	verification: {
		google: "",
		yandex: "",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			id="top"
			suppressHydrationWarning
			className={cx(
				manrope.variable,
				dmSans.variable,
				geistMono.variable,
				GeistPixelSquare.variable
			)}
		>
			<body className="min-h-screen antialiased">
				<ThemeProvider attribute="class" defaultTheme="light">
					<TopNavbar />
					<main className="min-h-[70vh] pt-24 pb-[clamp(4rem,9vw,8rem)]">{children}</main>
					<SiteFooter />
				</ThemeProvider>
			</body>
		</html>
	);
}
