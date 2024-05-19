"use client";

import { useState } from "react";
import Sidebar from "../elements/Sidebar";

const DashboardTeacher = ({ children }: { children: React.ReactNode }) => {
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
};

export default DashboardTeacher;
