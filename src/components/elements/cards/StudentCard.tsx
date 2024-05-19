import Link from "next/link";
import Dropdown from "../buttons/Dropdown";
import { useRef } from "react";
import { toast } from "sonner";
import DeleteModal from "../modals/DeleteModal";
import { Student } from "@/types/student.types";
import axios from "axios";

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

    const modalUnlinkRef = useRef<any>(null);

    const showModalUnlink = () => {
        if (modalUnlinkRef.current) {
            modalUnlinkRef.current.showModal();
        }
    };

    const dropdownClassItems = [
        {
            icon: "link_off",
            text: "Unlink",
            type: "danger",
            url: showModalUnlink,
        },
    ];

    const unlinkStudent = async () => {
        // toast.success("Student unlinked successfully");
        // modalUnlinkRef.current?.close();
        await axios
            .put(`/api/students/${student.id}/unlink`)
            .then(() => {
                toast.success("Student unlinked successfully");
                modalUnlinkRef.current?.close();
            })
            .catch((err) => {
                console.log(err);
                if (err?.response.status === 400) {
                    toast.error(err?.response?.data?.message);
                } else if (err?.response.status === 500) {
                    toast.error("Server Error");
                } else {
                    toast.error("Something went wrong");
                }
                modalUnlinkRef.current?.close();
            });
    };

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
                    {(student._count?.adventures ?? 0) +
                        (student._count?.alphabets ?? 0) +
                        (student._count?.numbers ?? 0)}
                </p>
            </Link>

            <DeleteModal
                ref={modalUnlinkRef}
                textMain={`Are you sure want to unlink ${student.name}?`}
                textSecondary="This action cannot be undone and will permanently delete this class"
                onClick={unlinkStudent}
            />
        </div>
    );
};

export default StudentCard;
