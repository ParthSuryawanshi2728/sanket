import type { Metadata } from "next";
import { Anek_Latin, Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";
import { themeScript } from "@/lib/theme";

const body = Atkinson_Hyperlegible_Next({
    variable: "--font-body",
    subsets: ["latin"],
    adjustFontFallback: false,
    fallback: ["system-ui", "sans-serif"],
});

const display = Anek_Latin({
    variable: "--font-display",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://sanket-ruby.vercel.app"),

    title: "Sanket | Learn Indian Sign Language",

    description:
        "Learn Indian Sign Language through short, interactive lessons. Start learning your first 40 signs with Sanket.",

    applicationName: "Sanket",

    openGraph: {
        type: "website",
        siteName: "Sanket",
        title: "Sanket | Learn Indian Sign Language",
        description:
            "Learn Indian Sign Language through short, interactive lessons. Start learning your first 40 signs with Sanket.",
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
