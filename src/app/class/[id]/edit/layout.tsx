import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Edit a Class | SILAR",
};

export default function EditClassLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
