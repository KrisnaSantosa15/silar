import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Class Settings | SILAR",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
