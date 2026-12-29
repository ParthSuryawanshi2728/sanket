
import type { MetadataRoute } from "next";

const BASE_URL = "https://sanket-ruby.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
    const publicRoutes = [
        "",
        "/about",
        "/credits",
        "/learn",
        "/limits",
        "/practice",
        "/privacy",
    ];

    return publicRoutes.map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.7,
    }));
}
