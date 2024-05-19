import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create new Class | SILAR",
};

export default function AddClassLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
