import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Read Sanket's privacy policy to understand how your information is handled.",
};
import { PageHeading } from "@/components/page-heading";

export default function Privacy() {
    return <PageHeading>Privacy</PageHeading>;
}

