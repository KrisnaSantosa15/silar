"use client";

// import { Metadata } from "next";
import Link from "next/link";
import { useRef, useState } from "react";
import { toast } from "sonner";

const Page = () => {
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
                    href="/dashboard/class"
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
                        <div className="relative inline-block text-left">
                            <div>
                                <button
                                    id="menu-button"
                                    type="button"
                                    className="btn btn-ghost border-gray-300 py-2 px-3 text-sm h-fit min-h-fit"
                                    aria-expanded="true"
                                    aria-haspopup="true"
                                    // onclick="dropdownToggle()"
                                >
                                    Options
                                    <span className="material-symbols-outlined !text-xl !leading-4 pointer-events-none">
                                        expand_more
                                    </span>
                                </button>
                            </div>
                            <div
                                id="menu-dropdown"
                                className="absolute right-0 z-20 mt-2 w-44 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all ease-in-out duration-100 hidden opacity-0 scale-95 focus:outline-none sm:w-56"
                                role="menu"
                                aria-orientation="vertical"
                                aria-labelledby="menu-button"
                                tabIndex={-1}
                            >
                                <div className="py-1" role="none">
                                    {/* Active: "bg-gray-100 text-gray-900", Not Active: "text-gray-700" */}
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-300 to-cyan-800" />
                                        Cyan Blaze
                                    </button>
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-300 to-purple-800" />
                                        Purple Blaze
                                    </button>
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-800" />
                                        Yellow Blaze
                                    </button>
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-red-300 to-red-800" />
                                        Red Blaze
                                    </button>
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-red-800" />
                                        Red Sumice
                                    </button>
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-400 to-purple-800" />
                                        Cyan Sumice
                                    </button>
                                    <button
                                        type="button"
                                        className="text-gray-700 w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-150 ease-in-out hover:bg-gray-200"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-green-600" />
                                        Zombie Green
                                    </button>
                                </div>
                            </div>
                        </div>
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
