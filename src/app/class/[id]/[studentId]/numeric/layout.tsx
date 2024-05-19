import { Metadata } from "next";

export const metadata: Metadata = {
    title: "New Number Assessment | SILAR",
};

export default function NumbersAssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
