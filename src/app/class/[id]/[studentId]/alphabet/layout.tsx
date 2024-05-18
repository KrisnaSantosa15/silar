import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Buat Asesmen Huruf | SILAR",
};

export default function AlphabetsAssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
