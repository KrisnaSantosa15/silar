import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Class | SILAR",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
