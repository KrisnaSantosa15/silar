import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Assessment Result | SILAR",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
