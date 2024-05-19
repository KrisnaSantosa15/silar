import { Metadata } from "next";

export const metadata: Metadata = {
    title: "New Alphabet Assessment | SILAR",
};

export default function AlphabetsAssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
