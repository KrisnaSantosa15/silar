"use client";

import Button from "@/components/elements/buttons/Button";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

const Page = () => {
    const { id, studentId } = useParams();
    const router = useRouter();

    toast.error("Not allowed for this time!");
    router.back();

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">
                            Assessment Adventures
                        </p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            Akmal Wirajo
                        </p>
                    </div>
                </div>
                <div className="grid gap-4 mt-4 grid-cols-1 group-[.open]:grid-cols-1 sm:grid-cols-2 lg:group-[.open]:grid-cols-2">
                    <div>
                        <p className="text-header mb-2">Learning Progress</p>
                        <div className="border border-gray-300 p-2 rounded-lg group-[.open]:h-fit sm:h-full lg:group-[.open]:h-full">
                            <div>
                                <p>Letter Learned</p>
                                <div className="mt-2 min-h-28 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                </div>
                            </div>
                            <div className="mt-3">
                                <p>Letter Yet Learned</p>
                                <div className="mt-2 min-h-28 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                    <div className="skeleton rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="text-header mb-2">Observation Form</p>
                        <div className="border border-gray-300 p-2 py-4 rounded-lg">
                            <div className="text-center">
                                <p className="font-semibold tracking-tight">
                                    Test by observation - 23 April 2024
                                </p>
                                <p className="text-sm text-gray-400">
                                    Score the student&apos;s ability to apply
                                    the knowledge and skills learned.
                                </p>
                            </div>
                            <div className="my-1 sm:my-2">
                                <p className="text-gray-400 text-sm">
                                    Item to be evaluated
                                </p>
                                <p className="text-header">A, B, C and E</p>
                            </div>
                            <form>
                                <label className="form-control w-full mb-1">
                                    <div className="label">
                                        <span className="label-text">
                                            Clarity of Sign
                                        </span>
                                    </div>
                                    <input
                                        type="number"
                                        min={1}
                                        max={100}
                                        placeholder="Score"
                                        className="input input-bordered rounded-md w-full py-2 px-3 text-sm h-fit min-h-fit number-input-no-arrow"
                                        disabled
                                    />
                                </label>
                                <label className="form-control w-full mb-1">
                                    <div className="label">
                                        <span className="label-text">
                                            Fluency
                                        </span>
                                    </div>
                                    <input
                                        type="number"
                                        min={1}
                                        max={100}
                                        placeholder="Score"
                                        className="input input-bordered rounded-md w-full py-2 px-3 text-sm h-fit min-h-fit number-input-no-arrow"
                                        disabled
                                    />
                                </label>
                                <label className="form-control w-full mb-3">
                                    <div className="label">
                                        <span className="label-text">
                                            Comprehension
                                        </span>
                                    </div>
                                    <input
                                        type="number"
                                        min={1}
                                        max={100}
                                        placeholder="Score"
                                        className="input input-bordered rounded-md w-full py-2 px-3 text-sm h-fit min-h-fit number-input-no-arrow"
                                        disabled
                                    />
                                </label>
                                <div className="flex justify-end gap-2">
                                    <Link
                                        href={`/class/${id}/${studentId}`}
                                        className="btn btn-outline btn-error rounded-md py-2 px-3 text-sm h-fit min-h-fit hover:!text-white"
                                    >
                                        Cancel
                                        <span className="material-symbols-outlined !text-xl !leading-4">
                                            cancel
                                        </span>
                                    </Link>
                                    <Button
                                        text="See Result"
                                        type="primary"
                                        textPosition="left"
                                        icon="assignment_turned_in"
                                        disabled={true}
                                        buttonType="button"
                                    />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
