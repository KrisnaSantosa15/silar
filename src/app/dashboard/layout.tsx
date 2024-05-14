"use client";

import Sidebar from "@/components/elements/Sidebar";
import { useState } from "react";

export default function DashboardLayout({
    children, // will be a page or nested layout
}: {
    children: React.ReactNode;
}) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <section>
            <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />

            <div className={`${isOpen ? "open " : ""} group`}>
                {children}

                {/* MARGIN FOR BOTTOM NAVIGATION */}
                <div className="h-10 w-full sm:hidden"></div>
            </div>
        </section>
    );
}
