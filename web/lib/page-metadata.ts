import type { Metadata } from "next";

/**
 * Next.js replaces openGraph and twitter as a whole, it does not merge them.
 * So every page repeats the shared fields and the preview image here.
 */
export function pageMetadata(path: string, title: string, description: string): Metadata {
    const fullTitle = `${title} | Sanket`;
    const social = { title: fullTitle, description, images: ["/opengraph-image.png"] };
    return {
        title: fullTitle,
        description,
        openGraph: {
            type: "website",
            siteName: "Sanket",
            locale: "en_IN",
            url: path,
            ...social,
        },
        twitter: { card: "summary_large_image", ...social },
    };
}
