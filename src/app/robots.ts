import type { MetadataRoute } from "next";

import { DATA } from "@/data/resume";

const robots = (): MetadataRoute.Robots => ({
	rules: { userAgent: "*", allow: "/" },
	sitemap: `${DATA.url}/sitemap.xml`,
});

export default robots;
