import { Metadata } from "next";

export const metadata: Metadata = {
    title: "New Adventure Assessment | SILAR",
};

export default function AdventuresAssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
