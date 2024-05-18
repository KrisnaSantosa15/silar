"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type DropdownItem = {
    icon?: string;
    text: string;
    type: string;
    url: string | (() => void);
};

type DropdownProps = {
    dropdownItems: DropdownItem[];
    icon?: string;
    text?: string;
    textPosition?: "left" | "right";
    size?: "sm" | "md" | "lg";
    buttonType?: "default" | "square";
    buttonColor?: "default" | "ghost" | "primary";
};

const typeList: Record<string, { text: string; bg: string }> = {
    default: {
        text: "text-gray-700",
        bg: "hover:bg-gray-200",
    },
    warning: {
        text: "text-yellow-700",
        bg: "bg-yellow-100 hover:bg-yellow-200",
    },
    danger: {
        text: "text-red-700",
        bg: "bg-red-100 hover:bg-red-200",
    },
};

const btnType = {
    default: "btn-circle",
    square: "btn-square",
};

const btnColor = {
    default: "bg-white text-black hover:bg-gray-200",
    ghost: "border-gray-400 bg-gray-200 text-black hover:bg-gray-300",
    primary: "btn-primary text-white",
};

const sizeList = {
    sm: "w-6 h-6 sm:h-8 sm:w-8",
    md: "w-8 h-8 sm:h-10 sm:w-10",
    lg: "w-10 h-10 sm:h-12 sm:w-12",
};

const Dropdown = ({
    dropdownItems,
    icon = "more_horiz",
    text,
    textPosition = "left",
    size = "md",
    buttonType = "default",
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
        <div className="relative inline-block text-left" ref={menuRef}>
            {/* w-6 h-6 sm:h-8 sm:w-8 */}
            <button
                type="button"
                className={`${btnType[buttonType]} ${btnColor[buttonColor]} ${
                    !text && sizeList[size]
                } ${
                    text ? "w-fit" : ""
                } btn z-10 px-3 py-2 flex justify-center items-center transition-colors duration-200 ease-in-out cursor-pointer pointer-events-auto text-sm h-fit min-h-fit`}
                aria-expanded="true"
                aria-haspopup="true"
                onClick={toggleDropdown}
            >
                {text && textPosition == "left" && text + " "}
                <i className="material-symbols-outlined pointer-events-none !text-xl !leading-[0]">
                    {icon}
                </i>
                {text && textPosition == "right" && " " + text}
            </button>
            <div
                className={`${
                    isOpen
                        ? "opacity-100 scale-100 "
                        : "hidden scale-95 opacity-0 "
                }absolute right-0 z-20 mt-2 w-32 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all ease-in-out duration-100   focus:outline-none sm:w-56`}
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex={-1}
            >
                <div className="py-1" role="none">
                    {dropdownItems.map((item, index) => {
                        const itemType = typeList[item?.type || "default"];
                        if (typeof item.url === "string") {
                            return (
                                <Link
                                    key={index}
                                    href={item.url}
                                    className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out ${itemType.text} ${itemType.bg}`}
                                    role="menuitem"
                                    tabIndex={-1}
                                >
                                    {item.icon && (
                                        <span className="material-symbols-outlined !text-xl">
                                            {item.icon}
                                        </span>
                                    )}
                                    {item.text}
                                </Link>
                            );
                        } else {
                            return (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={item.url}
                                    className={`flex items-center gap-2 w-full px-4 py-2 text-sm transition-colors duration-150 ease-in-out ${itemType.text} ${itemType.bg}`}
                                    role="menuitem"
                                    tabIndex={-1}
                                >
                                    {item.icon && (
                                        <span className="material-symbols-outlined !text-xl">
                                            {item.icon}
                                        </span>
                                    )}
                                    {item.text}
                                </button>
                            );
                        }
                    })}
                </div>
            </div>
        </div>
    );
};

export default Dropdown;
