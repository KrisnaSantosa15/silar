import Link from "next/link";
import Dropdown from "../buttons/Dropdown";

type ClassCard = {
    classnews?: string;
};

const ClassCard = ({ classnews }: ClassCard) => {
    const dropdownClassItems = [
        {
            icon: "border_color",
            text: "Edit",
            type: "default",
            url: "#",
        },
        {
            icon: "delete",
            text: "Delete",
            type: "danger",
            url: "#",
        },
    ];

    return (
        <div
            className={`${
                classnews ? classnews + " " : ""
            }group/class border border-gray-300 rounded-lg transition-shadow duration-200 ease-in-out hover:shadow-lg`}
        >
            <div className="flex flex-col justify-between rounded-t-lg text-white bg-gradient-to-br from-purple-500 to-purple-800 p-2 h-fit sm:h-28">
                <div className="w-full h-fit flex justify-end">
                    <Dropdown dropdownItems={dropdownClassItems} size="sm" />
                </div>
                <Link
                    href={"/dashboard/class"}
                    className="font-semibold tracking-tight mt-5 sm:mt-0"
                >
                    SDN Labschool Cibiru
                </Link>
            </div>
            <Link
                className="p-2 flex flex-col justify-between pointer-events-auto"
                href={"/dashboard/class"}
            >
                <div className="flex gap-2">
                    <div>
                        <p className="text-sm">Student</p>
                        <p className="font-semibold text-xl tracking-tight">
                            12
                        </p>
                    </div>
                    <div>
                        <p className="text-sm">Activity</p>
                        <p className="font-semibold text-xl tracking-tight">
                            32
                        </p>
                    </div>
                </div>
                <p className="text-xs text-gray-500 italic mt-3">
                    Created 12 Jan 2024
                </p>
            </Link>
        </div>
    );
};

export default ClassCard;
