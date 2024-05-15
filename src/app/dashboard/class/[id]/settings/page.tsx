"use client";

import DropdownColor from "@/components/elements/buttons/DropdownColor";
// import { Metadata } from "next";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";

const Page = () => {
    const { id } = useParams();

    const [inviteCode] = useState("AJ8003");
    const modalDeleteRef: any = useRef(null);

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
            onClick: () => {},
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-300 to-purple-800"></div>
                    Royal Amethyst
                </>
            ),
            onClick: () => {},
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-800" />
                    Sunny Delight
                </>
            ),
            onClick: () => {},
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-red-300 to-red-800" />
                    Fiery Passion
                </>
            ),
            onClick: () => {},
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-red-800" />
                    Mystic Ember
                </>
            ),
            onClick: () => {},
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-400 to-purple-800" />
                    Cosmic Twilight
                </>
            ),
            onClick: () => {},
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-green-600" />
                    Toxic Jungle
                </>
            ),
            onClick: () => {},
        },
    ];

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
                    href={`/dashboard/class/${id}`}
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
                        <DropdownColor dropdownItems={dropdownItems}>
                            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-300 to-cyan-800"></div>
                            Electric Lagoon
                            <span className="material-symbols-outlined !text-xl !leading-[0]">
                                expand_more
                            </span>
                        </DropdownColor>
                    </div>
                </div>
                <div>
                    <p className="text-header">Class</p>
                    <div className="divider my-0" />
                    <div className="flex justify-between items-center my-3">
                        <p>Invite Code</p>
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
                    </div>
                    <div className="flex justify-between items-center my-3">
                        <div>
                            <p>Delete class</p>
                            <p className="text-gray-400 text-sm">
                                This action will delete this class permanently,
                                and can&apos;t undo
                            </p>
                        </div>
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
                    </div>
                </div>
            </section>

            {/* MODAL DELETE CLASS */}
            <dialog
                className="modal modal-bottom sm:modal-middle"
                ref={modalDeleteRef}
            >
                <div className="modal-box rounded-lg p-4">
                    <div className="h-14 w-14 flex justify-center items-center rounded-full bg-red-100 mb-2">
                        <div className="h-10 w-10 flex justify-center items-center rounded-full bg-red-200">
                            <span className="material-symbols-outlined text-red-800">
                                error
                            </span>
                        </div>
                    </div>
                    <h3 className="font-semibold tracking-tight">
                        Are you sure want to delete this?
                    </h3>
                    <p className="py-2 text-gray-400 text-sm">
                        This action will delete all your class data, and
                        can&apos;t be undo
                    </p>
                    <div className="form-control">
                        <label className="label cursor-pointer p-0 gap-2 !justify-start w-fit">
                            <input
                                type="checkbox"
                                className="checkbox checkbox-error [--chkfg:white] checkbox-sm rounded-lg"
                            />
                            <span className="label-text text-gray-400">
                                I know what i&apos;m doing
                            </span>
                        </label>
                    </div>
                    <div className="modal-action">
                        <form method="dialog">
                            <button
                                type="submit"
                                className="btn py-2 px-3 text-sm h-fit min-h-fit me-2"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-error py-2 px-3 text-sm h-fit min-h-fit text-white"
                            >
                                Delete
                            </button>
                        </form>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button type="submit">close</button>
                </form>
            </dialog>
        </main>
    );
};

export default Page;
