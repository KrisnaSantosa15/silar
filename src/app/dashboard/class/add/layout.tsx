import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Batu kelas baru | SILAR",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
