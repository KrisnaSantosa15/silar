"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import "chart.js/auto";
import StudentCard from "@/components/elements/cards/StudentCard";
import BarChart from "@/components/elements/charts/BarChart";
import { fetcher } from "@/utils/db/fetcher";
import { SilarClass } from "@/types/class.tyoes";
import useSWR from "swr";
import { Student } from "@/types/student.types";
import { useFormik } from "formik";
import AlertBanner from "@/components/elements/banners/AlertBanner";
import { toast } from "sonner";

interface StudentCount {
    assesment: number;
    adventures: number;
    alphabets: number;
    numbers: number;
}

interface ClassData {
    student: Student[];
}

const Page = () => {
    const { id } = useParams();
    const pathname = usePathname();
    const router = useRouter();

    const formik = useFormik({
        initialValues: { keyword: "" },
        onSubmit: async (values) => {
            console.log(values);

            router.push(pathname + "?keyword=" + values.keyword);
        },
    });

    const { data, error, isLoading } = useSWR(
        `/api/silar_classes/${id}?name=${formik.values.keyword}`,
        fetcher
    );
    const {
        data: adventureAvgScore,
        error: errorAdv,
        isLoading: isLoadingAdv,
    } = useSWR(`/api/silar_classes/${id}/assesment/adventures`, fetcher);
    const {
        data: alphabetsAvgScore,
        error: errorAlp,
        isLoading: isLoadingAlp,
    } = useSWR(`/api/silar_classes/${id}/assesment/alphabets`, fetcher);
    const {
        data: numbersAvgScore,
        error: errorNum,
        isLoading: isLoadingNum,
    } = useSWR(`/api/silar_classes/${id}/assesment/numbers`, fetcher);

    if (!isLoading && !data?.data) {
        toast.error("Class is not exist!");
        router.push("/");
    }

    const silarClass: SilarClass = data?.data;

    let totalCounts: StudentCount = {
        assesment: 0,
        adventures: 0,
        alphabets: 0,
        numbers: 0,
    };
    const getTotalCounts = (classData: ClassData): StudentCount => {
        classData.student.forEach((student: any) => {
            totalCounts.assesment += student._count.assesment;
            totalCounts.adventures += student._count.adventures;
            totalCounts.alphabets += student._count.alphabets;
            totalCounts.numbers += student._count.numbers;
        });

        return totalCounts;
    };

    if (silarClass) {
        totalCounts = getTotalCounts(silarClass);
    }

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div
                    className={`rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-700 h-28 sm:h-36`}
                >
                    <div>
                        <p className="text-white text-sm -mb-1">Class</p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            {silarClass?.name || "Class Name"}
                        </p>
                    </div>
                </div>
                <div className="flex justify-between items-center my-3">
                    <p className="text-header">Statistics</p>
                    <Link
                        href={`/class/${id}/settings`}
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

                        {!error && isLoading ? (
                            <div className="skeleton w-full min-h-36 sm:min-h-64"></div>
                        ) : error ? (
                            <AlertBanner
                                text="An error occurred while fetching data!"
                                color="error"
                                className="h-full flex justify-center items-center"
                            />
                        ) : (
                            <div className="w-full border border-gray-300 p-2 rounded-lg sm:min-h-64">
                                <BarChart
                                    type="totalPlaying"
                                    chartData={totalCounts}
                                />
                            </div>
                        )}
                    </div>
                    <div>
                        {/* <p className="text-xs mb-2 sm:text-sm">
                            Duration per-session (second)
                        </p> */}
                        {!error && isLoading ? (
                            <div className="skeleton w-full min-h-36 sm:min-h-64"></div>
                        ) : error ? (
                            <AlertBanner
                                text="An error occurred while fetching data!"
                                color="error"
                                className="h-full flex justify-center items-center"
                            />
                        ) : (
                            <div className="w-full border border-gray-300 p-2 rounded-lg sm:min-h-64">
                                <BarChart
                                    type="durationPerSession"
                                    chartData={""}
                                />
                            </div>
                        )}
                    </div>
                    <div>
                        {/* <p className="text-xs mb-2 sm:text-sm">Avg. Score</p> */}
                        {!error &&
                        !errorAdv &&
                        !errorAlp &&
                        !errorNum &&
                        (isLoadingAdv || isLoadingAlp || isLoadingNum) ? (
                            <div className="skeleton w-full min-h-36 sm:min-h-64"></div>
                        ) : error || errorAdv || errorAlp || errorNum ? (
                            <AlertBanner
                                text="An error occurred while fetching data!"
                                color="error"
                                className="h-full flex justify-center items-center"
                            />
                        ) : (
                            <div className="w-full border border-gray-300 p-2 rounded-lg sm:min-h-64">
                                <BarChart type="avgScore" chartData={""} />
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <div className="items-center justify-between my-3 sm:flex">
                        <p className="text-header">
                            Students{" ("}
                            {silarClass?.student?.length || 0}
                            {")"}
                        </p>
                        <div className="flex">
                            <form
                                onSubmit={formik.handleSubmit}
                                className="w-full"
                            >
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
                    ) : data?.data && data.data.student.length === 0 ? (
                        <AlertBanner
                            text="You haven't any student yet!"
                            color="default"
                        />
                    ) : (
                        <div className="grid grid-cols-2 gap-2 group-[.open]:grid-cols-2 md:group-[.open]:grid-cols-4 md:grid-cols-4">
                            {data.data?.student.map(
                                (item: Student, i: number) => (
                                    <StudentCard
                                        key={i}
                                        id={id}
                                        student={item}
                                    />
                                )
                            )}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Page;

// const getFormattedDate = (date) => {
//     const day = String(date.getDate()).padStart(2, "0");
//     const month = String(date.getMonth() + 1).padStart(2, "0"); // getMonth() returns 0-based month
//     const year = date.getFullYear();

//     return `${day}-${month}-${year}`;
// };
