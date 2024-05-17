import Link from "next/link";
import Dropdown from "../buttons/Dropdown";
import { Student } from "@/types/student.types";
import useSWR from "swr";
import { fetcher } from "@/utils/db/fetcher";

const StudentCard = ({
    student,
    id,
}: {
    student: Student;
    id: string | string[];
}) => {
    if (Array.isArray(id)) {
        id = id[0];
    }

    // const { data, isLoading } = useSWR(
    //     `/api/games/student/${student.id}`,
    //     fetcher
    // );

    const dropdownClassItems = [
        {
            icon: "border_color",
            text: "Edit",
            type: "default",
            url: "#",
        },
        {
            icon: "link_off",
            text: "Unlink",
            type: "danger",
            url: "#",
        },
    ];

    return (
        <div className="group/card border border-gray-300 p-2 rounded-lg min-h-32 flex flex-col justify-between transition-shadow duration-200 ease-in-out hover:shadow-lg">
            <div className="flex justify-between items-center">
                <Link
                    href={`/class/${id}/${student.id}`}
                    className="font-semibold tracking-tight text-base lg:text-nowrap transition-colors duration-100 ease-in-out hover:text-cyan-600 sm:text-lg"
                >
                    {student.name}
                </Link>
                <div className="w-full flex justify-end">
                    <Dropdown
                        dropdownItems={dropdownClassItems}
                        buttonColor="ghost"
                        buttonType="square"
                        size="sm"
                    />
                </div>
            </div>
            <Link
                href={`/class/${id}/${student.id}`}
                className="transition-colors duration-100 ease-in-out hover:text-cyan-600"
            >
                <p className="text-sm text-gray-500 -mb-1">Total Plays</p>
                <p className="font-semibold tracking-tight text-lg sm:text-xl">
                    32
                </p>
            </Link>
        </div>
    );
};

export default StudentCard;
