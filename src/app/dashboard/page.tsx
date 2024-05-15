"use client";

import Clock from "@/components/elements/Clock";
import ClassCard from "@/components/elements/cards/ClassCard";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Page = () => {
    const { data: session } = useSession();

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4 grid gap-4 grid-cols-1 sm:grid-cols-2">
                <div className="h-32 overflow-hidden p-4 rounded-lg bg-gradient-to-b from-cyan-200 to-cyan-100 sm:h-64">
                    <p className="text-cyan-700 -mb-1">Good Morning</p>
                    <p className="text-cyan-700 font-semibold tracking-tight text-xl sm:text-3xl">
                        {/* {session?.user?.name} */}
                        Nama Kamu
                    </p>
                </div>
                <Clock />
            </section>

            <section className="mx-auto max-w-7xl rounded-xl mb-4">
                <div className="items-center justify-between mb-4 sm:flex">
                    <p className="text-header">Your class</p>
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

                <div className="transition-all duration-200 ease-in-out grid grid-cols-2 gap-2 group-[.open]:grid-cols-2 sm:grid-cols-4 lg:group-[.open]:grid-cols-4">
                    {Array.from({ length: 10 }, (_, i) => (
                        <ClassCard key={i} />
                    ))}
                </div>
            </section>

            <Link
                href={"/dashboard/class/add"}
                className="fixed right-5 bottom-[70px] z-20 btn border-gray-300 flex items-center gap-2 rounded-lg py-2 px-3 text-sm w-fit h-fit min-h-fit hover:bg-cyan-500 hover:text-white sm:bottom-5"
            >
                <span className="hidden sm:block">Create class</span>
                <span className="material-symbols-outlined"> add </span>
            </Link>
        </main>
    );
};

export default Page;
