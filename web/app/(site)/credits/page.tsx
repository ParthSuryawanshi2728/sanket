import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Credits",
    description: "Meet the people and discover the resources behind Sanket, an Indian Sign Language learning platform.",
};
import { PageHeading } from "@/components/page-heading";

export default function Credits() {
    return <PageHeading>Credits</PageHeading>;
}

