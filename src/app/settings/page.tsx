"use client";

import Banner from "@/components/elements/banners/Banner";
import DeleteModal from "@/components/elements/modals/DeleteModal";
import Link from "next/link";
import { useRef } from "react";

const Page = () => {
    const modalDeleteRef: any = useRef(null);

    const showModalDelete = () => {
        if (modalDeleteRef.current) {
            modalDeleteRef.current.showModal();
        }
    };

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <Banner textMain="SILAR" textSecondary="Settings" />
                <div className="my-5">
                    <p className="text-header">Personalize</p>
                    <div className="divider my-0" />
                    <div className="flex justify-between items-center my-3">
                        <p className="text-sm sm:text-base">Change Theme</p>
                        <button
                            type="button"
                            className="btn btn-ghost border-gray-300 py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Light (default)
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                expand_more
                            </span>
                        </button>
                    </div>
                    {/* <div className="flex justify-between items-center my-3">
                        <p>Primary Color</p>
                        <button
                            type="button"
                            className="btn btn-ghost border-gray-300 py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Options
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                expand_more
                            </span>
                        </button>
                    </div> */}
                    {/* <div className="flex justify-between items-center my-3">
                        <p>Font Size</p>
                        <button
                            type="button"
                            className="btn btn-ghost border-gray-300 py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Options
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                expand_more
                            </span>
                        </button>
                    </div> */}
                </div>
                <div>
                    <p className="text-header">Account</p>
                    <div className="divider my-0" />
                    <div className="flex justify-between items-center my-3">
                        <div>
                            <p className="text-sm sm:text-base">
                                Detail account info
                            </p>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                This will show you about your full account
                                informations
                            </p>
                        </div>
                        <button
                            type="button"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Detil
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                info
                            </span>
                        </button>
                    </div>
                    <div className="flex justify-between items-center my-3">
                        <div>
                            <p className="text-sm sm:text-base">
                                Remove my account
                            </p>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                This action will remove your account
                                permanently, and can&apos;t undo
                            </p>
                        </div>
                        <button
                            type="button"
                            className="btn btn-error text-white py-2 px-3 text-sm h-fit min-h-fit"
                            onClick={showModalDelete}
                        >
                            Delete
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                delete
                            </span>
                        </button>
                    </div>
                </div>
            </section>

            <DeleteModal
                ref={modalDeleteRef}
                textMain="Are you sure want to delete this account?"
                textSecondary="This action will delete all your data and can't be undo"
                onClick={() => console.log("Clicked")}
            />

            {/* MODAL DELETE USER */}
            {/* <dialog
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
                        Are you sure want to delete this account?
                    </h3>
                    <p className="py-2 text-gray-400 text-sm">
                        This action will delete all your data and can&apos;t be
                        undo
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
            </dialog> */}
        </main>
    );
};

export default Page;
