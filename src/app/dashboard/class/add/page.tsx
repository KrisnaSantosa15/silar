"use client";

import Link from "next/link";

const Page = () => {
    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4 gap-2 grid grid-cols-1 group-[.open]:grid-cols-1 sm:grid-cols-2 lg:group-[.open]:grid-cols-2">
                <div className="border border-gray-300 rounded-lg p-4">
                    <p className="text-header">Class Form</p>
                    <form>
                        <div className="mb-3">
                            <label className="form-control w-full">
                                <div className="label">
                                    <span className="label-text">
                                        Class Name
                                    </span>
                                </div>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your class name..."
                                    className="input input-bordered rounded-lg px-3 py-2 text-sm h-fit min-h-fit w-full"
                                />
                            </label>
                            <label className="form-control">
                                <div className="label">
                                    <span className="label-text">
                                        Description
                                    </span>
                                </div>
                                <textarea
                                    className="textarea textarea-bordered h-24 px-3"
                                    name="description"
                                    placeholder="Your class description..."
                                    defaultValue={""}
                                />
                            </label>
                            <label className="form-control w-full">
                                <div className="label">
                                    <span className="label-text">
                                        Class Code
                                    </span>
                                </div>
                                <div className="join">
                                    <button
                                        type="button"
                                        className="btn btn-primary text-white join-item px-3 py-2 text-sm h-fit min-h-fit"
                                    >
                                        Generate
                                    </button>
                                    <input
                                        className="input input-bordered join-item w-full px-3 py-2 text-sm h-fit min-h-fit"
                                        placeholder="XXXXX"
                                        name="code"
                                        disabled
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-primary text-white join-item p-2 text-sm h-fit min-h-fit"
                                    >
                                        <span className="material-symbols-outlined !text-xl !leading-5">
                                            content_copy
                                        </span>
                                    </button>
                                </div>
                            </label>
                        </div>
                        <div className="flex justify-end items-center gap-2">
                            <Link
                                href={"/dashboard"}
                                className="btn py-2 px-3 text-sm h-fit min-h-fit"
                            >
                                Cancel
                            </Link>
                            <button
                                type="button"
                                className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit text-white"
                            >
                                Create Class
                            </button>
                        </div>
                    </form>
                </div>
                <div>
                    <p className="text-header">Preview</p>
                    <div className="group/class border border-gray-300 rounded-lg transition-shadow duration-200 ease-in-out hover:shadow-lg">
                        <div className="flex flex-col justify-between rounded-t-lg text-white bg-gradient-to-br from-cyan-500 to-purple-600 p-2 h-fit sm:h-28">
                            <div className="w-full flex justify-end">
                                <button
                                    type="button"
                                    className="btn btn-circle z-10 h-8 w-8 !min-h-fit p-0 flex justify-center items-center bg-white text-black transition-colors duration-200 ease-in-out cursor-pointer pointer-events-auto hover:bg-gray-200"
                                >
                                    <i className="material-symbols-outlined pointer-events-none">
                                        more_horiz
                                    </i>
                                </button>
                            </div>
                            <p className="font-semibold tracking-tight">
                                SDN Labschool Cibiru
                            </p>
                        </div>
                        <div className="p-2 flex flex-col justify-between pointer-events-auto">
                            <div className="flex gap-2">
                                <div>
                                    <p className="text-sm">Student</p>
                                    <p className="font-semibold text-xl tracking-tight">
                                        12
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
                                Created 12 Jan 2024
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
