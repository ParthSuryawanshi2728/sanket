import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Learn Indian Sign Language",
    description: "Explore interactive lessons and learn Indian Sign Language one sign at a time with Sanket.",
};
import { PageHeading } from "@/components/page-heading";

export default function Learn() {
    return <PageHeading>Learn</PageHeading>;
}

