import Link from "next/link";
import Dropdown from "../buttons/Dropdown";
import { SilarClass } from "@/types/class.tyoes";
import { dropdownItemColors } from "@/utils/dropdownItemColors";
import DeleteModal from "../modals/DeleteModal";
import { useRef } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type ClassCard = {
    classnews?: string;
    classItem: SilarClass;
};

const ClassCard = ({ classnews, classItem }: ClassCard) => {
    const modalDeleteRef = useRef<any>(null);
    const { push } = useRouter();

    const showModalDelete = () => {
        if (modalDeleteRef.current) {
            modalDeleteRef.current.showModal();
        }
    };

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
            url: showModalDelete,
        },
    ];

    const dateFormatted = (date: string) => {
        const d = new Date(date);
        const day = d.getDate();
        const month = d.toLocaleString("default", { month: "short" });
        const year = d.getFullYear();
        return `${day} ${month} ${year}`;
    };

    const deleteClass = async () => {
        // toast.success("Class deleted successfully");
        // modalDeleteRef.current?.close();
        await axios
            .delete(`/api/silar_classes/${classItem.classCode}`)
            .then(() => {
                toast.success("Class deleted successfully");
                modalDeleteRef.current?.close();
                push("/");
            })
            .catch((err) => {
                if (err?.response.status === 400) {
                    toast.error(err?.response?.data?.message);
                } else if (err?.response.status === 500) {
                    toast.error("Server Error");
                } else {
                    toast.error("Something went wrong");
                }
                modalDeleteRef.current?.close();
            });
    };

    return (
        <>
            <div
                className={`${
                    classnews ? classnews + " " : ""
                }group/class border border-gray-300 rounded-lg transition-shadow duration-200 ease-in-out hover:shadow-lg`}
            >
                <div
                    className={`flex flex-col justify-between rounded-t-lg text-white bg-gradient-to-br ${
                        dropdownItemColors[
                            classItem.bgColor || "Electric Lagoon"
                        ]
                    } p-2 h-fit sm:h-28`}
                >
                    <div className="w-full h-fit flex justify-end">
                        <Dropdown
                            dropdownItems={dropdownClassItems}
                            size="sm"
                        />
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
                                {classItem?.student.length || 0}
                            </p>
                        </div>
                        {/* <div>
                        <p className="text-sm">Activity</p>
                        <p className="font-semibold text-xl tracking-tight">
                            {classItem?._count?.assessment || 0}
                        </p>
                    </div> */}
                    </div>
                    <p className="text-xs text-gray-500 italic mt-3">
                        Created {dateFormatted(classItem.createdAt)}
                    </p>
                </Link>
            </div>

            <DeleteModal
                ref={modalDeleteRef}
                textMain="Are you sure want to delete this class?"
                textSecondary="This action cannot be undone and will permanently delete this class"
                onClick={deleteClass}
            />
        </>
    );
};

export default ClassCard;
