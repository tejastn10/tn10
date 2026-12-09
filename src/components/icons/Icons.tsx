import type { JSX } from "react";
import { BsDatabaseX } from "react-icons/bs";
import { FaAws } from "react-icons/fa6";
import { GoContainer } from "react-icons/go";
import { PiTreeStructure, PiWarehouse } from "react-icons/pi";
import {
	RiArticleLine,
	RiBook2Line,
	RiBriefcase4Line,
	RiDatabase2Line,
	RiMapPin3Line,
	RiMoreLine,
	RiRotateLockLine,
	RiStickyNoteLine,
	RiTimer2Line,
	RiTwitterXLine,
} from "react-icons/ri";
import {
	RxCalendar,
	RxChatBubble,
	RxCheck,
	RxChevronRight,
	RxCode,
	RxCodesandboxLogo,
	RxCopy,
	RxEnvelopeClosed,
	RxFile,
	RxGear,
	RxGithubLogo,
	RxGlobe,
	RxHome,
	RxLayers,
	RxLink2,
	RxLinkedinLogo,
	RxMoon,
	RxReader,
	RxSun,
} from "react-icons/rx";
import {
	SiAndroid,
	SiAngular,
	SiAnsible,
	SiApple,
	SiAuth0,
	SiBurpsuite,
	SiCapacitor,
	SiChai,
	SiChocolatey,
	SiCircleci,
	SiCivicrm,
	SiClickhouse,
	SiCloudflare,
	SiCypress,
	SiDart,
	SiDatadog,
	SiDebian,
	SiDjango,
	SiDocker,
	SiElectron,
	SiExpress,
	SiFastapi,
	SiFastify,
	SiFig,
	SiFirebase,
	SiFlask,
	SiFlutter,
	SiGit,
	SiGithubactions,
	SiGitlab,
	SiGnubash,
	SiGo,
	SiGooglebigquery,
	SiGooglecloud,
	SiGraphql,
	SiHomebrew,
	SiJavascript,
	SiJest,
	SiJsonwebtokens,
	SiKotlin,
	SiKubernetes,
	SiMocha,
	SiMongodb,
	SiMysql,
	SiNestjs,
	SiNextdotjs,
	SiNginx,
	SiNodedotjs,
	SiNpm,
	SiOkta,
	SiOpencollective,
	SiPostgresql,
	SiPypi,
	SiPython,
	SiReact,
	SiRedis,
	SiRedux,
	SiReduxsaga,
	SiRust,
	SiSass,
	SiSecurityscorecard,
	SiSocketdotio,
	SiSqlite,
	SiSupabase,
	SiSvelte,
	SiSwagger,
	SiSwift,
	SiTailwindcss,
	SiTerraform,
	SiTurborepo,
	SiTypescript,
	SiVercel,
	SiVitest,
	SiVuedotjs,
	SiYarn,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

import type { TECH } from "@/constants/data";

export type IconProps = React.SVGProps<SVGSVGElement>;

// ? Orca (stablyai) has no icon in react-icons: a one-colour take on its swoosh-and-fin mark
const OrcaMark = (props?: IconProps) => (
	<svg
		viewBox="0 0 24 24"
		width="1em"
		height="1em"
		fill="currentColor"
		aria-hidden="true"
		{...props}
	>
		<path d="M1.5 18.2c3.2-2.2 6.9-3.4 10.6-3.9l-.7 2.2c-3.3.3-6.6.9-9.9 1.7Z" />
		<path d="M13.6 3.4l1.3.2-2.3 16.6-1.4.5Z" />
		<path d="M12.9 13.3c3-2.9 6.6-4.4 10.1-4.5-2.4 1.3-5 3.5-7 6.6l-3.2 5 1-5.1Z" />
		<ellipse cx="18" cy="7.3" rx="1.5" ry=".65" transform="rotate(-14 18 7.3)" />
	</svg>
);

const Icons = {
	// * UI Elements
	sun: (props?: IconProps) => <RxSun {...props} />,
	moon: (props?: IconProps) => <RxMoon {...props} />,
	file: (props?: IconProps) => <RxFile {...props} />,
	copy: (props?: IconProps) => <RxCopy {...props} />,
	link: (props?: IconProps) => <RxLink2 {...props} />,
	check: (props?: IconProps) => <RxCheck {...props} />,
	template: (props?: IconProps) => <SiFig {...props} />,
	reader: (props?: IconProps) => <RxReader {...props} />,
	note: (props?: IconProps) => <RiStickyNoteLine {...props} />,
	paper: (props?: IconProps) => <RiArticleLine {...props} />,
	calendar: (props?: IconProps) => <RxCalendar {...props} />,
	duration: (props?: IconProps) => <RiTimer2Line {...props} />,
	chevron: (props?: IconProps) => <RxChevronRight {...props} />,
	location: (props?: IconProps) => <RiMapPin3Line {...props} />,
	more: (props?: IconProps) => <RiMoreLine {...props} />,
	book: (props?: IconProps) => <RiBook2Line {...props} />,

	// * Navbar
	home: (props?: IconProps) => <RxHome {...props} />,
	blog: (props?: IconProps) => <RxLayers {...props} />,
	work: (props?: IconProps) => <RiBriefcase4Line {...props} />,
	github: (props?: IconProps) => <RxGithubLogo {...props} />,
	X: (props?: IconProps) => <RiTwitterXLine {...props} />,
	email: (props?: IconProps) => <RxEnvelopeClosed {...props} />,
	linkedin: (props?: IconProps) => <RxLinkedinLogo {...props} />,

	// * Home Page
	projects: (props?: IconProps) => <RxCodesandboxLogo {...props} />,
	contact: (props?: IconProps) => <RxChatBubble {...props} />,

	// * Languages
	javascript: (props?: IconProps) => <SiJavascript {...props} />,
	typescript: (props?: IconProps) => <SiTypescript {...props} />,
	python: (props?: IconProps) => <SiPython {...props} />,
	dart: (props?: IconProps) => <SiDart {...props} />,
	go: (props?: IconProps) => <SiGo {...props} />,
	rust: (props?: IconProps) => <SiRust {...props} />,
	bash: (props?: IconProps) => <SiGnubash {...props} />,

	// * Frontend Frameworks & Libraries
	react: (props?: IconProps) => <SiReact {...props} />,
	vue: (props?: IconProps) => <SiVuedotjs {...props} />,
	svelte: (props?: IconProps) => <SiSvelte {...props} />,
	angular: (props?: IconProps) => <SiAngular {...props} />,
	electron: (props?: IconProps) => <SiElectron {...props} />,
	tailwind: (props?: IconProps) => <SiTailwindcss {...props} />,
	scss: (props?: IconProps) => <SiSass {...props} />,
	nextjs: (props?: IconProps) => <SiNextdotjs {...props} />,
	flutter: (props?: IconProps) => <SiFlutter {...props} />,
	redux: (props?: IconProps) => <SiRedux {...props} />,
	reduxsaga: (props?: IconProps) => <SiReduxsaga {...props} />,
	turborepo: (props?: IconProps) => <SiTurborepo {...props} />,

	// * Backend Frameworks & Technologies
	node: (props?: IconProps) => <SiNodedotjs {...props} />,
	nestjs: (props?: IconProps) => <SiNestjs {...props} />,
	express: (props?: IconProps) => <SiExpress {...props} />,
	fastify: (props?: IconProps) => <SiFastify {...props} />,
	fastapi: (props?: IconProps) => <SiFastapi {...props} />,
	django: (props?: IconProps) => <SiDjango {...props} />,
	flask: (props?: IconProps) => <SiFlask {...props} />,
	graphql: (props?: IconProps) => <SiGraphql {...props} />,
	rest: (props?: IconProps) => <SiSwagger {...props} />,
	websockets: (props?: IconProps) => <SiSocketdotio {...props} />,

	// * Databases
	database: (props?: IconProps) => <RiDatabase2Line {...props} />,
	postgres: (props?: IconProps) => <SiPostgresql {...props} />,
	mysql: (props?: IconProps) => <SiMysql {...props} />,
	mongo: (props?: IconProps) => <SiMongodb {...props} />,
	redis: (props?: IconProps) => <SiRedis {...props} />,
	sqlite: (props?: IconProps) => <SiSqlite {...props} />,
	firebase: (props?: IconProps) => <SiFirebase {...props} />,
	clickhouse: (props?: IconProps) => <SiClickhouse {...props} />,
	bigquery: (props?: IconProps) => <SiGooglebigquery {...props} />,
	// ? No Redshift mark in any icon set; a warehouse stands in for the data warehouse
	redshift: (props?: IconProps) => <PiWarehouse {...props} />,
	supabase: (props?: IconProps) => <SiSupabase {...props} />,

	// * Testing
	jest: (props?: IconProps) => <SiJest {...props} />,
	mocha: (props?: IconProps) => <SiMocha {...props} />,
	chai: (props?: IconProps) => <SiChai {...props} />,
	vitest: (props?: IconProps) => <SiVitest {...props} />,
	cypress: (props?: IconProps) => <SiCypress {...props} />,

	// * Cloud & DevOps
	aws: (props?: IconProps) => <FaAws {...props} />,
	azure: (props?: IconProps) => <VscAzure {...props} />,
	gcp: (props?: IconProps) => <SiGooglecloud {...props} />,
	docker: (props?: IconProps) => <SiDocker {...props} />,
	kubernetes: (props?: IconProps) => <SiKubernetes {...props} />,
	terraform: (props?: IconProps) => <SiTerraform {...props} />,
	ansible: (props?: IconProps) => <SiAnsible {...props} />,
	cloudflare: (props?: IconProps) => <SiCloudflare {...props} />,
	nginx: (props?: IconProps) => <SiNginx {...props} />,
	network: (props?: IconProps) => <RxGlobe {...props} />,
	vercel: (props?: IconProps) => <SiVercel {...props} />,
	container: (props?: IconProps) => <GoContainer {...props} />,

	// * CI/CD
	actions: (props?: IconProps) => <SiGithubactions {...props} />,
	gitlabci: (props?: IconProps) => <SiGitlab {...props} />,
	circleci: (props?: IconProps) => <SiCircleci {...props} />,

	// * Broader Concepts
	architecture: (props?: IconProps) => <RxLayers {...props} />,
	systemdesign: (props?: IconProps) => <SiOpencollective {...props} />,

	// * Mobile Development
	reactnative: (props?: IconProps) => <SiReact {...props} />,
	kotlin: (props?: IconProps) => <SiKotlin {...props} />,
	swift: (props?: IconProps) => <SiSwift {...props} />,
	android: (props?: IconProps) => <SiAndroid {...props} />,
	ios: (props?: IconProps) => <SiApple {...props} />,
	capacitor: (props?: IconProps) => <SiCapacitor {...props} />,

	// * Security
	oauth: (props?: IconProps) => <SiAuth0 {...props} />,
	jwt: (props?: IconProps) => <SiJsonwebtokens {...props} />,
	sso: (props?: IconProps) => <SiOkta {...props} />,
	encryption: (props?: IconProps) => <SiSecurityscorecard {...props} />,
	security: (props?: IconProps) => <RiRotateLockLine {...props} />,
	soc2: (props?: IconProps) => <SiCivicrm {...props} />,
	pentesting: (props?: IconProps) => <SiBurpsuite {...props} />,
	csp: (props?: IconProps) => <SiDatadog {...props} />,

	// * Package Managers
	npm: (props?: IconProps) => <SiNpm {...props} />,
	yarn: (props?: IconProps) => <SiYarn {...props} />,
	pip: (props?: IconProps) => <SiPypi {...props} />,
	goget: (props?: IconProps) => <SiGo {...props} />,
	apt: (props?: IconProps) => <SiDebian {...props} />,
	homebrew: (props?: IconProps) => <SiHomebrew {...props} />,
	chocolatey: (props?: IconProps) => <SiChocolatey {...props} />,

	// * Version Control
	git: (props?: IconProps) => <SiGit {...props} />,

	// * Daily tools
	orca: (props?: IconProps) => <OrcaMark {...props} />,
	dbx: (props?: IconProps) => <BsDatabaseX {...props} />,

	// * Misc
	code: (props?: IconProps) => <RxCode {...props} />,
	gear: (props?: IconProps) => <RxGear {...props} />,
	datastructure: (props?: IconProps) => <PiTreeStructure {...props} />,
};

const logos: Record<TECH, (props?: IconProps) => JSX.Element> = {
	// * General
	General: Icons.code,
	Notes: Icons.note,
	Paper: Icons.paper,

	// * Frontend
	JavaScript: Icons.javascript,
	TypeScript: Icons.typescript,
	Dart: Icons.dart,
	React: Icons.react,
	Electron: Icons.electron,
	Flutter: Icons.flutter,
	NextJS: Icons.nextjs,
	Redux: Icons.redux,
	ReduxSaga: Icons.reduxsaga,
	Vue: Icons.vue,
	Svelte: Icons.svelte,
	Angular: Icons.angular,
	TailwindCSS: Icons.tailwind,
	SCSS: Icons.scss,

	// * Backend
	NodeJS: Icons.node,
	NestJS: Icons.nestjs,
	Express: Icons.express,
	Python: Icons.python,
	FastAPI: Icons.fastapi,
	Django: Icons.django,
	Flask: Icons.flask,
	Go: Icons.go,
	Rust: Icons.rust,
	Turborepo: Icons.turborepo,
	GraphQL: Icons.graphql,
	REST: Icons.rest,
	WebSockets: Icons.websockets,

	// * Databases
	Database: Icons.database,
	MongoDB: Icons.mongo,
	PostgreSQL: Icons.postgres,
	MySQL: Icons.mysql,
	Redis: Icons.redis,
	SQLite: Icons.sqlite,
	Firebase: Icons.firebase,
	ClickHouse: Icons.clickhouse,
	BigQuery: Icons.bigquery,
	Redshift: Icons.redshift,
	Supabase: Icons.supabase,

	// * Testing
	Jest: Icons.jest,
	Mocha: Icons.mocha,
	Chai: Icons.chai,
	Vitest: Icons.vitest,
	Cypress: Icons.cypress,

	// * Cloud & DevOps
	AWS: Icons.aws,
	Azure: Icons.azure,
	GCP: Icons.gcp,
	Docker: Icons.docker,
	Kubernetes: Icons.kubernetes,
	Bash: Icons.bash,
	Network: Icons.network,
	Terraform: Icons.terraform,
	Cloudflare: Icons.cloudflare,
	NGINX: Icons.nginx,

	// * CI/CD
	GithubActions: Icons.actions,
	GitLabCI: Icons.gitlabci,
	CircleCI: Icons.circleci,

	// * Broader Concepts
	Architecture: Icons.gear,
	SystemDesign: Icons.architecture,
	DataStructure: Icons.datastructure,

	// * Mobile Development
	ReactNative: Icons.reactnative,
	Kotlin: Icons.kotlin,
	Swift: Icons.swift,
	Android: Icons.android,
	iOS: Icons.ios,
	Capacitor: Icons.capacitor,

	// * Security
	OAuth: Icons.oauth,
	JWT: Icons.jwt,
	SSO: Icons.sso,
	Encryption: Icons.encryption,
	Security: Icons.security,
	SOC2: Icons.soc2,
	PenTesting: Icons.pentesting,
	CSP: Icons.csp,
};

// ? Accepts any name (project technologies are free-form strings) and falls back to a generic
// ? icon, so callers can render <Icon /> without casting or null checks
const getLogo = (name: TECH | string): React.ElementType => logos[name as TECH] ?? Icons.code;

export { getLogo, Icons };
