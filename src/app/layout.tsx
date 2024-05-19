import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import "./globalsIcons.css";
import NextAuthProvider from "@/utils/NextAuthProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Dashboard | SILAR",
    description: "First page of SILAR",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={inter.className}>
                <NextAuthProvider>{children}</NextAuthProvider>
                <Toaster richColors />
            </body>
        </html>
    );
}
