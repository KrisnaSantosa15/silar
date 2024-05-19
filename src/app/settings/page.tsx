"use client";

import Banner from "@/components/elements/banners/Banner";
import DeleteModal from "@/components/elements/modals/DeleteModal";
import { Teacher } from "@/types/teacher.types";
import { fetcher } from "@/utils/db/fetcher";
import { dateFormatted } from "@/utils/formatDate";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import useSWR from "swr";

const Page = () => {
    const { data: session } = useSession();
    const { push } = useRouter();

    const modalDeleteRef: any = useRef(null);
    const modalDetailsRef: any = useRef(null);

    const showModalDelete = () => {
        if (modalDeleteRef.current) {
            modalDeleteRef.current.showModal();
        }
    };

    const showModalDetails = () => {
        if (modalDetailsRef.current) {
            modalDetailsRef.current.showModal();
        }
    };

    //!
    //! ADA MASALAH PADA AMBIL SESSION
    //!

    const { data, isLoading } = useSWR(
        `/api/teachers/${session?.user?.teacherId}`,
        fetcher
    );
    const teacher: Teacher = data?.teacher || null;

    useEffect(() => {
        if (!isLoading && !teacher) {
            push("/");
        }
    }, [isLoading, teacher]);

    // if (!isLoading && !data?.teacher) {
    //     push("/");
    // }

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
                        {isLoading ? (
                            <div className="skeleton w-40 h-12 rounded-lg"></div>
                        ) : (
                            <button
                                type="button"
                                className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                                onClick={showModalDetails}
                            >
                                Detil
                                <span className="material-symbols-outlined !text-xl !leading-4">
                                    info
                                </span>
                            </button>
                        )}
                    </div>
                    {/* <div className="flex justify-between items-center my-3">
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
                    </div> */}
                </div>
            </section>

            <DeleteModal
                ref={modalDeleteRef}
                textMain="Are you sure want to delete this account?"
                textSecondary="This action will delete all your data and can't be undo"
                onClick={() => console.log("Clicked")}
            />

            {/* ACCOUNT DETAILS DIALOG */}
            <dialog
                className="modal modal-bottom sm:modal-middle"
                ref={modalDetailsRef}
            >
                {teacher && (
                    <div className="modal-box rounded-lg p-4">
                        <h3 className="font-semibold text-lg">
                            Account Details
                        </h3>

                        <p className="pt-4 text-gray-500 text-sm">E-mail</p>
                        <p className="font-semibold tracking-tight">
                            {session?.user?.email}
                        </p>

                        <p className="pt-4 text-gray-500 text-sm">Name</p>
                        <p className="font-semibold tracking-tight">
                            {teacher.name}
                        </p>

                        <p className="pt-4 text-gray-500 text-sm">Created At</p>
                        <p className="font-semibold tracking-tight">
                            {dateFormatted(teacher.createdAt)}
                        </p>

                        <div className="modal-action">
                            <form method="dialog">
                                <button
                                    type="submit"
                                    className="btn py-2 px-3 me-2 text-sm h-fit min-h-fit"
                                >
                                    Close
                                </button>
                            </form>
                        </div>
                    </div>
                )}
                <form method="dialog" className="modal-backdrop">
                    <button type="submit">close</button>
                </form>
            </dialog>
        </main>
    );
};

export default Page;
