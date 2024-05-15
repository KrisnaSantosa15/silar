"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type DropdownItem = {
    content: React.ReactNode;
    onClick: () => void;
};

type DropdownProps = {
    children: React.ReactNode;
    dropdownItems: DropdownItem[];
    width: "w-fit" | "w-full";
    buttonColor?: "default" | "ghost" | "primary";
};

// const typeList: Record<string, { text: string; bg: string }> = {
//     default: {
//         text: "text-gray-700",
//         bg: "hover:bg-gray-200",
//     },
//     warning: {
//         text: "text-yellow-700",
//         bg: "bg-yellow-100 hover:bg-yellow-200",
//     },
//     danger: {
//         text: "text-red-700",
//         bg: "bg-red-100 hover:bg-red-200",
//     },
// };

// const btnType = {
//     default: "btn-circle",
//     square: "btn-square",
// };

const btnColor = {
    default: "bg-white text-black hover:bg-gray-200",
    ghost: "border-gray-400 bg-gray-200 text-black hover:bg-gray-300",
    primary: "btn-primary text-white",
};

// const sizeList = {
//     sm: "w-6 h-6 sm:h-8 sm:w-8",
//     md: "w-8 h-8 sm:h-10 sm:w-10",
//     lg: "w-10 h-10 sm:h-12 sm:w-12",
// };

const DropdownColor = ({
    children,
    dropdownItems,
    width = "w-fit",
    buttonColor = "default",
}: DropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target as Node)
        ) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div
            className={`relative inline-block text-left ${width}`}
            ref={menuRef}
        >
            {/* w-6 h-6 sm:h-8 sm:w-8 */}
            <button
                type="button"
                className={`${btnColor[buttonColor]} ${width} btn btn-square z-10 px-3 py-2 flex justify-center items-center transition-colors duration-200 ease-in-out cursor-pointer pointer-events-auto text-sm h-fit min-h-fit`}
                aria-expanded="true"
                aria-haspopup="true"
                onClick={toggleDropdown}
            >
                {children}
            </button>
            <div
                className={`${
                    isOpen
                        ? "opacity-100 scale-100 "
                        : "hidden scale-95 opacity-0 "
                }absolute right-0 z-20 mt-2 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all ease-in-out duration-100 focus:outline-none ${
                    width == "w-full" ? "w-full" : "w-32 sm:w-56"
                }`}
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex={-1}
            >
                <div className="py-1 max-h-52 overflow-y-scroll" role="none">
                    {dropdownItems.map((item, index) => {
                        return (
                            <button
                                key={index}
                                type="button"
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                role="menuitem"
                                tabIndex={-1}
                                onClick={() => item.onClick()}
                            >
                                {item.content}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default DropdownColor;
