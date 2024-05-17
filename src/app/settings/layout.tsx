import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Settings | SILAR",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
