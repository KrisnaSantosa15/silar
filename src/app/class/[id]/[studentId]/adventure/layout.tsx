import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Buat Asesmen Adventure | SILAR",
};

export default function AdventuresAssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
