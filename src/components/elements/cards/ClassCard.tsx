import Link from "next/link";
import Dropdown from "../buttons/Dropdown";
import { SilarClass } from "@/types/class.tyoes";
import { dropdownItemColors } from "@/utils/dropdownItemColors";

type ClassCard = {
    classnews?: string;
    classItem: SilarClass;
};

const ClassCard = ({ classnews, classItem }: ClassCard) => {
    const dropdownClassItems = [
        {
            icon: "border_color",
            text: "Edit",
            type: "default",
            url: `/class/${classItem.classCode}/edit`,
        },
        {
            icon: "delete",
            text: "Delete",
            type: "danger",
            url: "#",
        },
    ];

    const dateFormatted = (date: string) => {
        const d = new Date(date);
        const day = d.getDate();
        const month = d.toLocaleString("default", { month: "short" });
        const year = d.getFullYear();
        return `${day} ${month} ${year}`;
    };

    return (
        <div
            className={`${
                classnews ? classnews + " " : ""
            }group/class border border-gray-300 rounded-lg transition-shadow duration-200 ease-in-out hover:shadow-lg`}
        >
            <div
                className={`flex flex-col justify-between rounded-t-lg text-white bg-gradient-to-br ${
                    dropdownItemColors[classItem.bgColor || "Electric Lagoon"]
                } p-2 h-fit sm:h-28`}
            >
                <div className="w-full h-fit flex justify-end">
                    <Dropdown dropdownItems={dropdownClassItems} size="sm" />
                </div>
                <Link
                    href={`/class/${classItem.classCode}`}
                    className="font-semibold tracking-tight mt-5 sm:mt-0"
                >
                    {classItem.name}
                </Link>
            </div>
            <Link
                className="p-2 flex flex-col justify-between pointer-events-auto"
                href={`/class/${classItem.classCode}`}
            >
                <div className="flex gap-2">
                    <div>
                        <p className="text-sm">Student</p>
                        <p className="font-semibold text-xl tracking-tight">
                            {classItem?.student?.length}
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
                    Created {dateFormatted(classItem.createdAt)}
                </p>
            </Link>
        </div>
    );
};

export default ClassCard;
