"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import "chart.js/auto";
import StudentCard from "@/components/elements/cards/StudentCard";
import BarChart from "@/components/elements/charts/BarChart";

const Page = () => {
    const { id } = useParams();

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">Class</p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            SDN LabSchool
                        </p>
                    </div>
                </div>
                <div className="flex justify-between items-center my-3">
                    <p className="text-header">Statistics</p>
                    <Link
                        href={`/dashboard/class/${id}/settings`}
                        className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                    >
                        Class Settings
                        <span className="material-symbols-outlined filled !text-xl !leading-4">
                            settings
                        </span>
                    </Link>
                </div>
                <div className="grid grid-cols-1 gap-2 group-[.open]:grid-cols-1 md:group-[.open]:grid-cols-3 md:grid-cols-3">
                    <div>
                        {/* <p className="text-xs mb-2 sm:text-sm">Total Playing</p> */}
                        <div className="w-full border border-gray-300 p-2 rounded-lg sm:min-h-64">
                            <BarChart type="totalPlaying" />
                        </div>
                    </div>
                    <div>
                        {/* <p className="text-xs mb-2 sm:text-sm">
                            Duration per-session (second)
                        </p> */}
                        <div className="w-full border border-gray-300 p-2 rounded-lg sm:min-h-64">
                            <BarChart type="durationPerSession" />
                        </div>
                    </div>
                    <div>
                        {/* <p className="text-xs mb-2 sm:text-sm">Avg. Score</p> */}
                        <div className="w-full border border-gray-300 p-2 rounded-lg sm:min-h-64">
                            <BarChart type="totalPlaying" />
                        </div>
                    </div>
                </div>

                <div>
                    <div className="items-center justify-between my-3 sm:flex">
                        <p className="text-header">Students</p>
                        <div className="flex">
                            <label className="input w-full input-bordered rounded-lg flex items-center gap-2 py-2 px-3 text-sm h-fit min-h-fit mt-2 sm:w-fit sm:mt-0">
                                <input
                                    type="text"
                                    className="grow"
                                    placeholder="Search"
                                />
                                <span className="material-symbols-outlined !text-xl !leading-4 opacity-70">
                                    search
                                </span>
                            </label>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 group-[.open]:grid-cols-2 md:group-[.open]:grid-cols-4 md:grid-cols-4">
                        {Array.from({ length: 6 }, (_, i) => (
                            <StudentCard key={i} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
