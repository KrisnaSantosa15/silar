import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Result of Assessment | SILAR",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
