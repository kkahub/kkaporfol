import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://kkahub.github.io/kkaporfol").replace(/\/$/, "");

	return [
		{
			url: siteUrl,
			lastModified: new Date(),
			changeFrequency: "yearly",
			priority: 1,
		},
		{
			url: `${siteUrl}/intro`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.8,
		},
		{
			url: `${siteUrl}/profile`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.8,
		},
		{
			url: `${siteUrl}/skill`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.8,
		},
		{
			url: `${siteUrl}/portfolio`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.8,
		},
		{
			url: `${siteUrl}/preview`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.8,
		},
		{
			url: `${siteUrl}/preview/chart`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 0.8,
		},
	];
}
