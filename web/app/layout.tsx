import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { themeScript } from "@/lib/theme";

const body = Atkinson_Hyperlegible_Next({
    variable: "--font-body",
    subsets: ["latin"],
    adjustFontFallback: false,
    fallback: ["system-ui", "sans-serif"],
});

const display = Bricolage_Grotesque({
    variable: "--font-display",
    subsets: ["latin"],
});


export const metadata: Metadata = {
    metadataBase: new URL("https://sanket-ruby.vercel.app"),

    title: {
        default: "Sanket | Learn Indian Sign Language",
        template: "%s | Sanket",
    },

    description:
        "Learn Indian Sign Language through short, interactive lessons. Start learning your first 40 signs with Sanket.",

    applicationName: "Sanket",

    openGraph: {
        type: "website",
        siteName: "Sanket",
        title: "Sanket | Learn Indian Sign Language",
        description:
            "Learn Indian Sign Language through short, interactive lessons. Start learning your first 40 signs with Sanket.",
        url: "https://sanket-ruby.vercel.app",
        locale: "en_IN",
    },

    twitter: {
        card: "summary_large_image",
        title: "Sanket | Learn Indian Sign Language",
        description:
            "Learn Indian Sign Language through short, interactive lessons. Start learning your first 40 signs with Sanket.",
    },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${body.variable} ${display.variable} h-full antialiased`}
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
