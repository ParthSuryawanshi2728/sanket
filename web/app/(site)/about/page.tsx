
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = {
    title: "About Sanket",
    description:
        "Discover Sanket, a platform making Indian Sign Language learning accessible through short and interactive lessons.",
};

export default function About() {
    return <PageHeading>About</PageHeading>;
}
