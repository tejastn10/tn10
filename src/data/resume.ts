import { Icons } from "@/components/icons/Icons";

export const DATA = {
	initials: "TN",
	name: "Tejas Nikhar",
	logoName: "tn10",

	url: "https://www.tejastn10.com",

	location: "Bangalore, INDIA",
	locationLink: "https://www.google.com/maps/place/bengaluru",

	description:
		"Software Engineer with a knack for creating and constantly learning. Obsessed with tech, design systems, and that new framework smell.",

	about: {
		content: [
			{
				text: "I began my software engineering journey in 2021 and am currently a Technical Lead at ",
				isLink: false,
			},
			{
				text: "HaBuild",
				url: "https://habuild.in",
				isLink: true,
			},
			{
				text: " where I'm helping shape product and engineering decisions. You might also find me at ",
				isLink: false,
			},
			{
				text: "BangPypers",
				url: "https://www.meetup.com/bangpypers/",
				isLink: true,
			},
			{
				text: " or ",
				isLink: false,
			},
			{
				text: "GitTogether",
				url: "https://www.meetup.com/gittogether-bengaluru/",
				isLink: true,
			},
			{
				text: " meetups, continuing to level up my Python, AI, and other skills while meeting fellow developers.",
				isLink: false,
			},
		],
	},

	navbar: [
		{ href: "/blog", icon: Icons.blog, label: "Blog" },
		{ href: "/work", icon: Icons.work, label: "Work" },
		{ href: "/projects", icon: Icons.projects, label: "Projects" },
	],

	showcase: {
		GitHub: {
			name: "GitHub",
			url: "https://github.com/tejastn10",
			icon: Icons.github,

			navbar: true,
		},
	},

	contact: {
		email: "tejastn10@gmail.com",
		tel: "+91 89280 88153",
		social: {
			X: {
				name: "X",
				url: "https://x.com/tejastn10",
				icon: Icons.X,

				navbar: true,
			},
			LinkedIn: {
				name: "LinkedIn",
				url: "https://www.linkedin.com/in/tejastn10",
				icon: Icons.linkedin,

				navbar: true,
			},
		},
	},

	work: [
		{
			company: "Habuild",
			href: "https://habuild.in",
			location: "Bangalore, India",
			logoUrl: "/habuild.png",
			start: "May 2025",
			end: "Present",
			roles: [
				{
					title: "Technical Lead | Software Development Engineer III",
					start: "May 2025",
					end: "Present",
					description: [
						"Worked through a production outage where Postgres connections ran out on a shared primary and crashed ECS tasks across services. Moved 60–70% of read traffic to idle replicas overnight, which brought reads back to p50 2–5 ms / p95 15–26 ms, and later used the same replica pattern for Redis.",
						"Led the migration of 3 legacy member tables and 35+ downstream tables across 5 microservices to a single UUID-keyed accounts + members model. Backfilled 5M+ records with dual writes and a phased, feature-flagged cutover, with no downtime, then archived the old tables.",
						"Built a Lambda-based OTP delivery system with separate senders per channel (WhatsApp via WABA, SMS via gateway) and per environment. It has handled peaks of ~1M+ OTPs with a 0% system-side error rate and 97% end-to-end delivery.",
						"Reworked authentication and brought registration for all frontends (free and paid) into one place, which stopped duplicate accounts being created. Added Redis-backed rate limiting to endpoints that were previously open.",
						"Split the free-member registration endpoint in two to close a data-exposure risk: a public challenge-registration flow, and an OTP-gated, rate-limited dashboard login. This also made personalized journeys possible for repeat-challenge members.",
						"Introduced GrowthBook for feature flags and experiments. It is now the standard way to control API rollouts at the NestJS controller level: legacy→v2 cutovers, dual-write toggles and percentage-based read migration.",
						"Put together a Docker-based Lambda scaffold (Node.js and Python templates with local SQS / API Gateway emulation), versioned and deployed via ECR, which the org now uses for containerized functions.",
						"Built a NestJS service template and a shared file service that removed duplicated S3 client code, and moved common GitHub Actions into an org-level workflows repo.",
						"Worked with Marketing to find out why source attribution was breaking for free-member registration and reactivation, and rebuilt the pipeline across web, mobile app and Truecaller.",
						"Set up branch-based dev deployments with GitHub Actions, standardized AWS resource names, and launched a Link service in Go before handing it over.",
					],
				},
			],
		},
		{
			company: "Rocketium",
			href: "https://rocketium.ai",
			location: "Bangalore, India",
			logoUrl: "/rocketium.png",
			start: "May 2021",
			end: "April 2025",
			roles: [
				{
					title: "Software Development Engineer II",
					start: "July 2022",
					end: "April 2025",
					description: [
						"Built an export pipeline on BullMQ that runs Puppeteer across parallel Lambda workers, handling 500K+ creatives/day for 10+ organizations with real-time status, retries and a database update on every completed job.",
						"Led the work to fix 800+ platform vulnerabilities as part of reaching SOC2 compliance.",
						"Migrated 65+ AWS Lambda functions (Node.js 14 → 18 → 20) along with their packages, and wrote a custom GitHub Action that deploys Docker-based Lambdas and enforces IAM.",
						"Containerized services on AWS ECS/ECR and set up GitHub Actions pipelines, bringing deployment time down from 20 minutes to 5.",
						"Built a Brand Safety system that checks GIFs and videos on Lambda, using Google Vision for frame-by-frame analysis and a rules engine covering 30+ workspace-specific brand rules.",
						"Automated canvas image export with Puppeteer on Lambda, including optimistic credit computation and recovery for stuck projects. Exports became 2m 45s faster on benchmarked 5,000-creative projects.",
						"Designed version history on S3 + Lambda. Brotli compression reduced its size by 40%, and S3 lifecycle policies expire old archives to keep storage costs down.",
						"Built Rocketium's core video editor, including the timeline, keyframe movement and layer snapping.",
					],
				},
				{
					title: "Software Development Engineer I",
					start: "May 2021",
					end: "July 2022",
					description: [
						"Worked with backend engineers to move heavy analytics calculations off the front end, taking processing from several minutes to 10–15 seconds.",
						"Wrote a new animation engine on the Web Animations API (WAAPI) that plays at a steady 50+ FPS across browsers and improved render performance by 40%.",
						"Set up Husky, Commitlint, PR templates and code review across 10+ repositories, plus a shared logging system for frontend and backend that helped resolve 50+ critical on-call issues.",
						"Built custom data filters for the Creative Analytics platform, used by enterprise clients including Airtel, ADA and Rappi.",
						"Changed front-end data handling to fail fast, so malformed or missing data shows up where it happens and is quicker to fix.",
						"Extended the video editor's property and styling system to video elements, and rebuilt interface components including the context menus.",
					],
				},
			],
		},
	],

	skills: [
		{
			label: "Languages",
			items: [
				{ icon: Icons.javascript(), name: "JavaScript" },
				{ icon: Icons.typescript(), name: "TypeScript" },
				{ icon: Icons.python(), name: "Python" },
				{ icon: Icons.dart(), name: "Dart" },
				{ icon: Icons.go(), name: "Go" },
			],
		},
		{
			label: "Frontend",
			items: [
				{ icon: Icons.react(), name: "React" },
				{ icon: Icons.redux(), name: "Redux" },
				{ icon: Icons.reduxsaga(), name: "Redux Saga" },
				{ icon: Icons.nextjs(), name: "Next.js" },
				{ icon: Icons.tailwind(), name: "Tailwind CSS" },
				{ icon: Icons.flutter(), name: "Flutter" },
			],
		},
		{
			label: "Backend",
			items: [
				{ icon: Icons.rest(), name: "Rest" },
				{ icon: Icons.websockets(), name: "WebSockets" },
				{ icon: Icons.node(), name: "Node.js" },
				{ icon: Icons.nestjs(), name: "Nest.js" },
				{ icon: Icons.express(), name: "Express" },
				{ icon: Icons.fastify(), name: "Fastify" },
				{ icon: Icons.jest(), name: "Jest" },
			],
		},
		{
			label: "Data",
			items: [
				{ icon: Icons.postgres(), name: "Postgres" },
				{ icon: Icons.mongo(), name: "MongoDB" },
				{ icon: Icons.redis(), name: "Redis" },
				{ icon: Icons.firebase(), name: "Firebase" },
				{ icon: Icons.bigquery(), name: "BigQuery" },
				{ icon: Icons.redshift(), name: "Redshift" },
			],
		},
		{
			label: "Infra",
			items: [
				{ icon: Icons.docker(), name: "Docker" },
				{ icon: Icons.vercel(), name: "Vercel" },
				{ icon: Icons.aws(), name: "AWS" },
				{ icon: Icons.nginx(), name: "Nginx" },
				{ icon: Icons.actions(), name: "GitHub Actions" },
			],
		},
		{
			label: "Daily drivers",
			items: [
				{ icon: Icons.orca(), name: "Orca" },
				{ icon: Icons.dbx(), name: "DBX" },
				{ icon: Icons.git(), name: "Git" },
			],
		},
	],

	projects: [
		{
			title: "Slate",
			href: "https://github.com/rivetron/slate",
			purpose: "CLI Presentations",
			featured: true,
			isTemplate: false,
			description:
				"A powerful command-line presentation tool that lets you create, manage, and deliver presentations directly from your terminal",
			technologies: ["Go", "Cobra", "CLI", "Presentations"],
			links: [
				{
					type: "Source",
					href: "https://github.com/rivetron/slate",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Tether",
			href: "https://github.com/rivetron/tether",
			purpose: "Short Link Service",
			featured: true,
			isTemplate: false,
			description:
				"A production-ready short URL service demonstrating clean architecture and industry best practices.",
			technologies: ["Go", "Gin", "Github Actions", "Short-Link"],
			links: [
				{
					type: "Source",
					href: "https://github.com/rivetron/tether",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Cortex",
			href: "https://github.com/rivetron/cortex",
			purpose: "Subdomain Discovery",
			featured: true,
			isTemplate: false,
			description:
				"A comprehensive, multi-technique subdomain reconnaissance engine built for modern security operations",
			technologies: ["Go", "Cobra", "Github Actions", "Sub-domains"],
			links: [
				{
					type: "Source",
					href: "https://github.com/rivetron/cortex",
					icon: Icons.github(),
				},
				{
					type: "Curl",
					href: "curl -sSf https://raw.githubusercontent.com/rivetron/cortex/main/scripts/install.sh | bash",
					icon: Icons.bash(),
				},
			],
		},
		{
			title: "GitGrove",
			href: "https://github.com/tejastn10/git-grove",
			purpose: "Interactive Git Explainer",
			featured: false,
			isTemplate: false,
			description:
				"An interactive Git explainer that teaches Git from your first commit to its object model through animated, step-through diagrams — with a live badge tracking the current stable Git release.",
			technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Framer Motion", "MDX"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/git-grove",
					icon: Icons.github(),
				},
				{
					type: "Website",
					href: "https://git-grove.vercel.app",
					icon: Icons.link(),
				},
			],
		},
		{
			title: "Dash",
			href: "https://github.com/tejastn10/dash",
			purpose: "Network Speedtest tool",
			featured: false,
			isTemplate: false,
			description:
				"A sleek Next.js starter template for building performance-focused frontend apps. Dash measures internet speed (download, upload, latency) with a clean, minimal UI.",
			technologies: [
				"Next.js",
				"React",
				"TypeScript",
				"TailwindCSS",
				"BiomeJS",
				"Husky",
				"Commitlint",
				"Vercel",
			],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/dash",
					icon: Icons.github(),
				},
				{
					type: "Website",
					href: "https://dash-eight-gamma.vercel.app/",
					icon: Icons.link(),
				},
			],
		},
		{
			title: "Ember",
			href: "https://github.com/tejastn10/ember",
			purpose: "Backend Observability Template",
			featured: false,
			isTemplate: true,
			description:
				"A scalable NestJS starter template with LGTM stack (Loki, Grafana, Tempo, Mimir) integration for full observability. Comes preconfigured with BiomeJS Husky, and Commitlint to ensure clean code and seamless developer experience.",
			technologies: [
				"NestJS",
				"TypeScript",
				"OpenTelemetry",
				"Loki",
				"Tempo",
				"Mimir",
				"Grafana",
				"Fastify",
				"BiomeJS",
				"Husky",
				"Commitlint",
				"Docker",
			],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/ember",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Papyrus",
			href: "https://github.com/tejastn10/papyrus",
			purpose: "PDF Password Management",
			featured: false,
			isTemplate: false,
			description:
				"A minimalist PDF utility that allows you to remove or add password protection to PDF files. Built using Python and FastAPI with a clean React frontend. Ideal for quick, secure, client-side PDF operations without file storage.",
			technologies: ["Python", "FastAPI", "React", "AntD", "Vite"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/papyrus",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Hollow",
			href: "https://github.com/tejastn10/hollow",
			purpose: "Network Packet Analysis",
			featured: false,
			isTemplate: false,
			description:
				"A modern, Electron-based network packet analyzer with a sleek UI, built using TypeScript and React. Designed as a Wireshark alternative for real-time packet inspection and analysis.",
			technologies: ["Electron", "TypeScript", "React", "tcpdump", "Ant Design", "Vite"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/hollow",
					icon: Icons.github(),
				},
				{
					type: "Download",
					href: "https://github.com/tejastn10/hollow/releases",
					icon: Icons.projects(),
				},
			],
		},
		{
			title: "Srotas",
			href: "https://github.com/tejastn10/srotas",
			purpose: "Event Management",
			featured: false,
			isTemplate: false,
			description:
				"A utility package providing event handler functions like debounce and throttle for efficient function execution. Built with TypeScript and optimized for React projects.",
			technologies: ["React", "TypeScript", "Vite", "BiomeJS", "Vitest"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/srotas",
					icon: Icons.github(),
				},
				{
					type: "NPM",
					href: "https://www.npmjs.com/package/srotas",
					icon: Icons.npm(),
				},
				{
					type: "Yarn",
					href: "https://classic.yarnpkg.com/en/package/srotas",
					icon: Icons.yarn(),
				},
			],
		},
		{
			title: "AWS-Lambda-Radar",
			href: "https://github.com/tejastn10/aws-lambda-radar",
			purpose: "Serverless Monitoring",
			featured: true,
			isTemplate: false,
			description:
				"Streamlined middleware for enhanced Lambda logging and error handling with automatic context capture for better traceability.",
			technologies: ["NodeJS", "AWS Lambda", "TypeScript", "CloudWatch"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/aws-lambda-radar",
					icon: Icons.github(),
				},
				{
					type: "NPM",
					href: "https://www.npmjs.com/package/aws-lambda-radar",
					icon: Icons.npm(),
				},
				{
					type: "Yarn",
					href: "https://classic.yarnpkg.com/en/package/aws-lambda-radar",
					icon: Icons.yarn(),
				},
			],
		},
		{
			title: "Quill",
			href: "https://github.com/tejastn10/quill",
			purpose: "Version Control",
			featured: false,
			isTemplate: false,
			description:
				"A lightweight Git clone in Go that explores versioning, file diffs, and object storage to understand distributed version control systems.",
			technologies: ["Go", "Cobra", "Github Actions"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/quill",
					icon: Icons.github(),
				},
				{
					type: "Curl",
					href: "curl -sSf https://raw.githubusercontent.com/tejastn10/quill/main/scripts/install.sh | bash",
					icon: Icons.bash(),
				},
			],
		},
		{
			title: "Brimstone",
			href: "https://github.com/tejastn10/brimstone",
			purpose: "Desktop Application Template",
			featured: false,
			isTemplate: true,
			description:
				"Modern Electron template with React and TypeScript, featuring Vite for fast development and pre-configured tools like BiomeJS and Husky.",
			technologies: ["Electron", "React", "TypeScript", "Vite", "BiomeJS", "Husky", "Commitlint"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/brimstone",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Celestria",
			href: "https://github.com/tejastn10/celestria",
			purpose: "Code Snippet Generator",
			featured: false,
			isTemplate: false,
			description:
				"An elegant Next.js application for generating, customizing, and sharing beautiful code snippets with support for multiple languages, themes, and export options.",
			technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Framer Motion"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/celestria",
					icon: Icons.github(),
				},
				{
					type: "Website",
					href: "https://celestria.vercel.app",
					icon: Icons.link(),
				},
			],
		},
		{
			title: "Nest Pingbot",
			href: "https://github.com/tejastn10/nest-pingbot",
			purpose: "Notifications",
			featured: false,
			isTemplate: false,
			description:
				"A NestJS messaging module for Slack and Discord notifications, built with a focus on simplicity and ease of use.",
			technologies: ["NestJS", "TypeScript", "Slack API", "Discord API"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/nest-pingbot",
					icon: Icons.github(),
				},
				{
					type: "NPM",
					href: "https://www.npmjs.com/package/nest-pingbot",
					icon: Icons.npm(),
				},
				{
					type: "Yarn",
					href: "https://classic.yarnpkg.com/en/package/nest-pingbot",
					icon: Icons.yarn(),
				},
			],
		},
		{
			title: "Gaia",
			href: "https://github.com/tejastn10/gaia",
			purpose: "Git Tools",
			featured: false,
			isTemplate: false,
			description:
				"CLI tool to seamlessly update the first commit message in a Git repository without manual intervention.",
			technologies: ["Go", "Cobra", "Github Actions"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/gaia",
					icon: Icons.github(),
				},
				{
					type: "Curl",
					href: "curl -sSf https://raw.githubusercontent.com/tejastn10/gaia/main/scripts/install.sh | bash",
					icon: Icons.bash(),
				},
			],
		},
		{
			title: "Nyx",
			href: "https://github.com/tejastn10/nyx",
			purpose: "Visual Effects",
			featured: false,
			isTemplate: false,
			description:
				"A Next.js project that recreates the iconic Matrix digital rain effect using the Canvas API. It delivers a smooth, visually striking animation optimized for performance.",
			technologies: ["NextJS", "React", "TypeScript", "Canvas", "TailwindCSS", "Vercel"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/nyx",
					icon: Icons.github(),
				},
				{
					type: "Website",
					href: "https://nyx-puce.vercel.app",
					icon: Icons.link(),
				},
			],
		},
		{
			title: "Acre",
			href: "https://github.com/tejastn10/acre",
			purpose: "Financial Tools",
			featured: false,
			isTemplate: false,
			description:
				"A sleek and interactive return calculator that visualizes investment growth over time using an Area Chart with Indian currency formatting.",
			technologies: ["NextJS", "React", "TypeScript", "Recharts", "TailwindCSS", "Vercel"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/acre",
					icon: Icons.github(),
				},
				{
					type: "Website",
					href: "https://acre-red.vercel.app",
					icon: Icons.link(),
				},
			],
		},
		{
			title: "Arbor",
			href: "https://github.com/tejastn10/arbor",
			purpose: "Frontend Template",
			featured: false,
			isTemplate: true,
			description:
				"A Next.js template with custom BiomeJS rules for consistent code quality. It includes Tailwind CSS, Husky, and Commitlint for a seamless developer experience.",
			technologies: ["NextJS", "TypeScript", "Tailwindcss", "BiomeJS", "Husky", "Commitlint"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/arbor",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Hearth",
			href: "https://github.com/tejastn10/hearth",
			purpose: "Backend Template",
			featured: false,
			isTemplate: true,
			description:
				"A minimal and scalable NestJS starter template with BiomeJS Husky, and Commitlint preconfigured for clean and efficient backend development.",
			technologies: ["NestJS", "TypeScript", "Docker", "Fastify", "BiomeJS", "Husky", "Commitlint"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/hearth",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Verve",
			href: "https://github.com/tejastn10/verve",
			purpose: "AI Automation",
			featured: false,
			isTemplate: false,
			description:
				"An AI-driven X bot that delivers daily personalized motivational messages to different audiences. It ensures a dose of positivity and inspiration every day!",
			technologies: ["Python", "Tweepy", "Hugging Face", "GPT-2", "Poetry"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/verve",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Halcyon",
			href: "https://github.com/tejastn10/halcyon",
			purpose: "File Management",
			featured: false,
			isTemplate: false,
			description:
				"Fast and lightweight Go-based CLI tool to detect and manage duplicate files effortlessly.",
			technologies: ["Go", "Cobra", "Github Actions"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/halcyon",
					icon: Icons.github(),
				},
				{
					type: "Curl",
					href: "curl -sSf https://raw.githubusercontent.com/tejastn10/halcyon/main/scripts/install.sh | bash",
					icon: Icons.bash(),
				},
			],
		},
		{
			title: "Argus",
			href: "https://github.com/tejastn10/argus",
			purpose: "Monitoring",
			featured: false,
			isTemplate: false,
			description:
				"An uptime monitoring service built with Go, containerized with Docker for ease of use. The Docker image is published on Docker Hub, making it accessible and ready for deployment.",
			technologies: ["Go", "Github Actions", "Docker"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/argus",
					icon: Icons.github(),
				},
				{
					type: "Registry",
					href: "https://hub.docker.com/r/tejastn10/argus",
					icon: Icons.docker(),
				},
			],
		},
		{
			title: "tn10",
			href: "https://github.com/tejastn10/tn10",
			purpose: "Portfolio",
			featured: false,
			isTemplate: false,
			description:
				"A personal portfolio built with Next.js and shadcn, designed to showcase projects and achievements with a sleek, developer-friendly design.",
			technologies: ["NextJS", "TypeScript", "shadcn", "TailwindCSS", "Vercel"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/tn10",
					icon: Icons.github(),
				},
				{
					type: "Website",
					href: "https://www.tejastn10.com",
					icon: Icons.link(),
				},
			],
		},
		{
			title: "Verdant",
			href: "https://github.com/tejastn10/verdant",
			purpose: "Monorepo Setup",
			featured: false,
			isTemplate: true,
			description:
				"A starter template built with Turborepo, NestJS, React, and ViteJS for quickly launching projects. It's flexible enough to add what you need, but expect it to be a work in progress!",
			technologies: [
				"Turborepo",
				"NodeJs",
				"TypeScript",
				"React",
				"NestJS",
				"ViteJS",
				"ESLint",
				"Prettier",
				"Husky",
			],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/verdant",
					icon: Icons.github(),
				},
			],
		},
		{
			title: "Eden",
			href: "https://github.com/tejastn10/eden",
			purpose: "React Starter",
			featured: false,
			isTemplate: true,
			description:
				"A lightweight front-end starter template with Vite, React, BiomeJS and Commitlint, ready for quick and clean project setups.",
			technologies: ["TypeScript", "React", "ViteJS", "BiomeJS", "Husky", "Commitlint"],
			links: [
				{
					type: "Source",
					href: "https://github.com/tejastn10/eden",
					icon: Icons.github(),
				},
			],
		},
	],

	// The home of Slate, Tether and Cortex, with its own site and support inbox
	rivetron: {
		name: "Rivetron",
		site: "https://rivetron.dev",
		email: "team@rivetron.dev",
	},

	workbench: {
		title: "Workbench",
		tagline:
			"A personal collection of agent skills, instructions, and MCP configuration for coding agents — reused across Claude Code, VS Code agents, and Codex so every agent pulls from the same conventions.",
		href: "https://github.com/tejastn10/workbench",
		site: "https://www.workbench.tejastn10.com",
		// Agents that load the workbench, drawn as the patch-bay jacks
		agents: ["Claude Code", "VS Code agents", "Codex"],
		highlights: [
			"14 skill categories — workflows, planning, design, PR review, quality, data, queues, observability, deployment, incident, security, study, visual, meta",
			"Distributed 3 ways: a portable `npx skills add` install for any agent, a managed Claude Code plugin with slash commands + MCP, or clone-and-symlink",
			"PR review skills distilled from ~120 real review comments, per stack — NestJS/TypeScript, Go, Python, React, DevOps",
			"Ships its own validator, lefthook + commitlint enforcement, and a docs site generated from the repo at build time",
		],
		technologies: ["Claude Code", "MCP", "Agent Skills", "Shell"],
	},

	education: [
		{
			school: "University of Mumbai",
			href: "https://mu.ac.in/",
			degree: "Bachelor of Technology, Computer Engineering",
			location: "Mumbai, India",
			logoUrl: "/mumbai.jpeg",
			start: "August 2017",
			end: "May 2021",
		},
	],
} as const;
