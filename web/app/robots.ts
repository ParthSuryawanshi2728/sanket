
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/maintainer", "/dev", "/spike"],
        },
        sitemap: "https://sanket-ruby.vercel.app/sitemap.xml",
    };
}
