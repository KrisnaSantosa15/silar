"use client";

import DropdownColor from "@/components/elements/buttons/DropdownColor";
import DeleteModal from "@/components/elements/modals/DeleteModal";
import DeleteClassModal from "@/components/elements/modals/DeleteModal";
import { SilarClass } from "@/types/class.tyoes";
import { fetcher } from "@/utils/db/fetcher";
import { dropdownItemColors } from "@/utils/dropdownItemColors";
import axios from "axios";
// import { Metadata } from "next";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";

const Page = () => {
    const { id } = useParams();
    const { push } = useRouter();
    const [bgColor, setBgColor] = useState("Electric Lagoon");
    const [inviteCode, setInviteCode] = useState("XXXXXX");
    const modalDeleteRef: any = useRef(null);

    const { data, isLoading } = useSWR(`/api/silar_classes/${id}`, fetcher);
    const silarClass: SilarClass = data?.data || null;

    useEffect(() => {
        if (!isLoading && !silarClass) {
            toast.error("Class is not exist!");
            push("/");
        } else if (!isLoading && silarClass) {
            setBgColor(silarClass.bgColor || "Electric Lagoon");
            setInviteCode(silarClass.classCode);
        }
    }, [isLoading, silarClass]);

    const showModalDelete = () => {
        if (modalDeleteRef.current) {
            modalDeleteRef.current.showModal();
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard
            .writeText(inviteCode)
            .then(() => {
                toast.success("Copied to clipboard");
            })
            .catch((err) => {
                toast.error("Failed to copy text: ", err);
            });
    };

    const dropdownItems = [
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-300 to-cyan-800"></div>
                    Electric Lagoon
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Electric Lagoon" });
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-300 to-purple-800"></div>
                    Royal Amethyst
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Royal Amethyst" });
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-800" />
                    Sunny Delight
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Sunny Delight" });
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-red-300 to-red-800" />
                    Fiery Passion
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Fiery Passion" });
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-red-800" />
                    Mystic Ember
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Mystic Ember" });
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-400 to-purple-800" />
                    Cosmic Twilight
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Cosmic Twilight" });
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-green-600" />
                    Toxic Jungle
                </>
            ),
            onClick: () => {
                editClassColor({ color: "Toxic Jungle" });
            },
        },
    ];

    const editClassColor = async ({ color }: { color: string }) => {
        setBgColor(color);
        await axios
            .put(`/api/silar_classes/${id}`, {
                bgColor: color,
            })
            .then(() => {
                toast.success("Class color edited successfully");
            })
            .catch((err) => {
                if (err?.response.status === 400) {
                    toast.error(err?.response?.data?.message);
                } else if (err?.response.status === 500) {
                    toast.error("Server Error");
                } else {
                    toast.error("Something went wrong");
                }
            });
    };

    const deleteClass = async () => {
        // toast.success("Class deleted successfully");
        // modalDeleteRef.current?.close();
        await axios
            .delete(`/api/silar_classes/${id}`)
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
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">Settings</p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            SDN LabSchool
                        </p>
                    </div>
                </div>
                <Link
                    href={`/class/${id}`}
                    className="btn btn-primary text-white py-2 px-3 mt-3 text-sm h-fit min-h-fit"
                >
                    <span className="material-symbols-outlined filled !text-xl !leading-4">
                        reply{" "}
                    </span>
                    Back
                </Link>
                <div className="mb-5 mt-3">
                    <p className="text-header">Personalize</p>
                    <div className="divider my-0" />
                    <div className="flex justify-between items-center my-3">
                        <p>Change Color</p>
                        {isLoading ? (
                            <div className="skeleton w-40 h-12 rounded-lg"></div>
                        ) : (
                            <DropdownColor dropdownItems={dropdownItems}>
                                <div
                                    className={`w-8 h-8 rounded-md bg-gradient-to-br ${dropdownItemColors[bgColor]}`}
                                ></div>
                                {bgColor}
                                <span className="material-symbols-outlined !text-xl !leading-[0]">
                                    expand_more
                                </span>
                            </DropdownColor>
                        )}
                    </div>
                </div>
                <div>
                    <p className="text-header">Class</p>
                    <div className="divider my-0" />
                    <div className="flex justify-between items-center my-3">
                        <p>Invite Code</p>
                        {isLoading ? (
                            <div className="skeleton w-40 h-12 rounded-lg"></div>
                        ) : (
                            <div className="flex flex-row gap-2 justify-center items-center">
                                <kbd className="kbd">{inviteCode}</kbd>
                                <button
                                    type="button"
                                    className="btn btn-primary text-white py-2 px-2 text-sm h-fit min-h-fit"
                                    onClick={copyToClipboard}
                                >
                                    <span className="material-symbols-outlined !text-xl !leading-4">
                                        content_copy
                                    </span>
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-between items-center my-3">
                        <div>
                            <p>Delete class</p>
                            <p className="text-gray-400 text-sm">
                                This action will delete this class permanently,
                                and can&apos;t undo
                            </p>
                        </div>
                        {isLoading ? (
                            <div className="skeleton w-40 h-12 rounded-lg"></div>
                        ) : (
                            <button
                                type="button"
                                className="btn btn-error text-white py-2 px-3 text-sm h-fit min-h-fit"
                                onClick={showModalDelete}
                            >
                                Delete Class
                                <span className="material-symbols-outlined !text-xl !leading-4">
                                    delete
                                </span>
                            </button>
                        )}
                    </div>
                </div>
            </section>

            <DeleteModal
                ref={modalDeleteRef}
                textMain="Are you sure want to delete this?"
                textSecondary="This action will delete this class permanently, and can't undo"
                onClick={deleteClass}
            />
        </main>
    );
};

export default Page;
