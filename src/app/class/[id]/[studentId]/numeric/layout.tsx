import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Buat Asesmen Angka | SILAR",
};

export default function NumbersAssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
