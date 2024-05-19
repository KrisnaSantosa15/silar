"use client";

import Clock from "@/components/elements/Clock";
import AlertBanner from "@/components/elements/banners/AlertBanner";
import ClassCard from "@/components/elements/cards/ClassCard";
import { SilarClass } from "@/types/class.tyoes";
import { fetcher } from "@/utils/db/fetcher";
import { useFormik } from "formik";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import useSWR from "swr";

const fetcherWithKeyword = async (url: string, keyword: string) => {
    const res = await fetch(`${url}?keyword=${keyword}`);
    return res.json();
};

const Page = () => {
    const { data: session } = useSession();
    const pathname = usePathname();
    const router = useRouter();

    const getTrimmedName = (name: string) => {
        if (name.length > 25) {
            return name.slice(0, 25) + "...";
        } else {
            return name;
        }
    };

    const formik = useFormik({
        initialValues: { keyword: "" },
        onSubmit: async (values) => {
            console.log(values);

            // await mutate(
            //     `/api/silar_classes/teacher/1`,
            //     await fetcherWithKeyword(
            //         `/api/silar_classes/teacher/1?keyword`,
            //         values.keyword
            //     )
            // );

            router.push(pathname + "?keyword=" + values.keyword);
        },
    });

    // Check if the session is loaded
    const shouldFetch = session && session.user && session.user.teacherId;

    // Use SWR only when the session is available
    const { data, error, isLoading } = useSWR(
        shouldFetch
            ? `/api/silar_classes/teacher/${session.user.teacherId}?keyword=${formik.values.keyword}`
            : null,
        fetcher
    );

    const getTimeName = () => {
        const date = new Date();
        const hours = date.getHours();
        if (hours >= 0 && hours < 12) {
            return "Good Morning";
        } else if (hours >= 12 && hours < 18) {
            return "Good Afternoon";
        } else {
            return "Good Evening";
        }
    };

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4 grid gap-4 grid-cols-1 sm:grid-cols-2">
                <div className="h-32 overflow-hidden p-4 rounded-lg bg-gradient-to-b from-cyan-200 to-cyan-100 sm:h-64">
                    <p className="text-cyan-700 -mb-1">{getTimeName()}</p>
                    <p className="text-cyan-700 font-semibold tracking-tight text-xl sm:text-3xl">
                        {getTrimmedName(
                            session?.user?.teacherName || "Nama Kamu"
                        )}
                    </p>
                </div>
                <Clock />
            </section>

            <section className="mx-auto max-w-7xl rounded-xl mb-4">
                <div className="items-center justify-between mb-4 sm:flex">
                    <p className="text-header">
                        Your class{" "}
                        {data?.silarClass?.length
                            ? "(" + data?.silarClass?.length + ")"
                            : "(0)"}
                    </p>
                    <div className="flex">
                        <form onSubmit={formik.handleSubmit} className="w-full">
                            <label className="input w-full input-bordered rounded-lg flex items-center gap-2 py-2 px-3 text-sm h-fit min-h-fit mt-2 sm:w-fit sm:mt-0">
                                <input
                                    type="text"
                                    className="grow"
                                    placeholder="Search"
                                    name="keyword"
                                    value={formik.values.keyword}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                <button
                                    type="submit"
                                    className="material-symbols-outlined cursor-pointer !text-xl !leading-4 opacity-70"
                                >
                                    search
                                </button>
                            </label>
                        </form>
                    </div>
                </div>

                {!error && isLoading ? (
                    <div className="grid grid-cols-2 gap-2 group-[.open]:grid-cols-2 md:group-[.open]:grid-cols-4 md:grid-cols-4">
                        <div className="skeleton h-32"></div>
                        <div className="skeleton h-32"></div>
                        <div className="skeleton h-32"></div>
                        <div className="skeleton h-32"></div>
                    </div>
                ) : error ? (
                    <AlertBanner
                        text="An error occurred while fetching data!"
                        color="error"
                    />
                ) : !data?.silarClass ? (
                    <AlertBanner
                        text="You haven't any class yet!"
                        color="default"
                    />
                ) : (
                    <div className="transition-all duration-200 ease-in-out grid grid-cols-2 gap-2 group-[.open]:grid-cols-2 sm:grid-cols-4 lg:group-[.open]:grid-cols-4">
                        {data.silarClass.map((item: SilarClass, i: number) => (
                            <ClassCard key={i} classItem={item} />
                        ))}
                    </div>
                )}
            </section>

            <Link
                href={"/class/add"}
                className="fixed right-5 bottom-[70px] z-20 btn border-gray-300 flex items-center gap-2 rounded-lg py-2 px-3 text-sm w-fit h-fit min-h-fit hover:bg-cyan-500 hover:text-white sm:bottom-5"
            >
                <span className="hidden sm:block">Create class</span>
                <span className="material-symbols-outlined"> add </span>
            </Link>
        </main>
    );
};

export default Page;
