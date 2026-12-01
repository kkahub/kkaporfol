import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
	const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kkahub.github.io/kkaporfol";

	return {
		rules: [
			{ userAgent: "*", allow: "/", disallow: "/ignore-pages" },
			{ userAgent: ["Googlebot", "Yeti"], allow: "/", disallow: "/api*/" },
		],
		host: siteUrl,
		sitemap: `${siteUrl.replace(/\/$/, "")}/sitemap.xml`,
	};
}
