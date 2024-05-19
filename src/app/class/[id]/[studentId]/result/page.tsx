"use client";

import Button from "@/components/elements/buttons/Button";
import { Student } from "@/types/student.types";
import { calculateWeightedTotalScore } from "@/utils/calculateAssessmentWeight";
import { fetcher } from "@/utils/db/fetcher";
import { dateFormatted } from "@/utils/formatDate";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";

type AssessmentDataRule = {
    clarity: number;
    comprehension: number;
    fluency: number;
    letters: string;
    learnedLetters: number;
    testedLetters: number;
    type: string;
    result?: number;
};

const Page = () => {
    const [isLoadingSubmit, setIsLoadingSubmit] = useState<boolean>(false);
    const [formData, setFormData] = useState<AssessmentDataRule>({
        clarity: 1,
        comprehension: 1,
        fluency: 1,
        letters: "",
        learnedLetters: 0,
        testedLetters: 0,
        type: "",
    });
    const router = useRouter();
    const { id, studentId } = useParams();

    const { data, error, isLoading } = useSWR(
        `/api/silar_classes/${id}/student/${studentId}`,
        fetcher
    );
    const student: Student = data?.student;

    if (!isLoading && data?.student?.classCode !== id) {
        router.back();
    }

    const getRank = () => {
        const result = formData?.result ?? 0;

        if (result > 90) {
            return "Supreme";
        } else if (result > 80) {
            return "Stellar";
        } else if (result > 70) {
            return "Impressive";
        } else if (result > 60) {
            return "Notable";
        } else {
            return "Mediocre";
        }
    };

    useEffect(() => {
        const data = localStorage.getItem("formDataAssessment");
        if (data) {
            const parsedData = JSON.parse(data);
            const result = calculateWeightedTotalScore({
                fluency: parsedData.fluency,
                clarity: parsedData.clarity,
                comprehension: parsedData.comprehension,
            });
            return setFormData({ ...parsedData, result });
        }

        if (!isLoading && error) {
            toast.error("Something went wrong");
            router.push(`/class/${id}/${studentId}`);
        }
        toast.error("Take new assessment first");
        router.push(`/class/${id}/${studentId}`);
    }, []);

    const saveAssessment = async () => {
        setIsLoadingSubmit(true);
        const { clarity, fluency, comprehension, type, letters } = formData;
        const assessmentData = {
            studentId: parseInt(
                Array.isArray(studentId) ? studentId[0] : studentId
            ),
            classCode: id,
            clarity,
            fluency,
            comprehension,
            type,
            learned: letters,
        };

        try {
            await axios.post("/api/assesments", assessmentData);
            toast.success("Assessment saved successfully");
            setIsLoadingSubmit(false);
            router.push(`/class/${id}/${studentId}`);
        } catch (error: any) {
            const { status, data } = error.response;

            if (status === 400) {
                toast.error(data?.message);
            } else if (status === 500) {
                toast.error("Server Error");
            } else {
                toast.error("Something went wrong");
            }
            setIsLoadingSubmit(false);
        }
    };

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">
                            Assessment{" "}
                            {formData?.type === "ALPHABET"
                                ? "Letter"
                                : "Number"}{" "}
                            Result
                        </p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            {student?.name || "Student Name"}
                        </p>
                    </div>
                </div>
                <div>
                    <p className="text-header my-3">Assessment Result</p>
                    <div className="border border-gray-300 p-2 rounded-lg">
                        <div className="mx-auto mt-4 w-fit">
                            {isLoading ? (
                                <div className="skeleton w-28 h-28 rounded-full shrink-0"></div>
                            ) : (
                                <div
                                    className={`text-center text-primary radial-progress [--size:8rem]`}
                                    style={
                                        {
                                            "--value": formData?.result || 0,
                                        } as React.CSSProperties
                                    }
                                    role="progressbar"
                                >
                                    <span className="text-gray-800">
                                        <p className="-mb-2 text-xl font-semibold tracking-tight">
                                            {formData?.result || 0}%
                                        </p>
                                        <p className="text-xs sm:text-sm">
                                            {getRank()}
                                        </p>
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="my-5 text-center">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                {formData?.type === "ALPHABET"
                                    ? "Letter"
                                    : "Number"}{" "}
                                to be tested
                            </p>
                            {isLoading ? (
                                <div className="flex justify-center items-center mt-3">
                                    <div className="skeleton rounded-lg h-6 w-36"></div>
                                </div>
                            ) : (
                                <p className="text-header text-lg sm:text-xl">
                                    {formData?.letters}
                                </p>
                            )}
                        </div>
                        <div className="max-w-3xl mx-auto grid grid-cols-2 gap-2 mb-3 text-center group-[.open]:text-center group-[.open]:grid-cols-2 sm:text-start sm:grid-cols-4 lg:group-[.open]:text-start lg:group-[.open]:grid-cols-4">
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Student
                                </p>
                                {isLoading ? (
                                    <div className="skeleton rounded-lg h-6 w-36 mt-3"></div>
                                ) : (
                                    <p className="text-header text-lg sm:text-xl">
                                        {student.name || "Student Name"}
                                    </p>
                                )}
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    {formData?.type === "ALPHABET"
                                        ? "Letter"
                                        : "Number"}{" "}
                                    Learned
                                </p>
                                {isLoading ? (
                                    <div className="skeleton rounded-lg h-6 w-36 mt-3"></div>
                                ) : (
                                    <p className="text-header text-lg sm:text-xl">
                                        {formData?.learnedLetters}
                                    </p>
                                )}
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Tested{" "}
                                    {formData?.type === "ALPHABET"
                                        ? "Letter"
                                        : "Number"}{" "}
                                </p>
                                {isLoading ? (
                                    <div className="skeleton rounded-lg h-6 w-36 mt-3"></div>
                                ) : (
                                    <p className="text-header text-lg sm:text-xl">
                                        {formData?.testedLetters}
                                    </p>
                                )}
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Assessment Date
                                </p>
                                {isLoading ? (
                                    <div className="skeleton rounded-lg h-6 w-36 mt-3"></div>
                                ) : (
                                    <p className="text-header text-lg sm:text-xl">
                                        {dateFormatted(
                                            new Date().toISOString()
                                        )}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="mb-3 mx-auto flex justify-between max-w-xs">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Clarity of Sign
                            </p>
                            {isLoading ? (
                                <div className="skeleton rounded-lg h-6 w-10 mt-3"></div>
                            ) : (
                                <p className="text-header text-lg sm:text-xl">
                                    {formData?.clarity}
                                </p>
                            )}
                        </div>
                        <div className="mb-3 mx-auto flex justify-between max-w-xs">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Fluency
                            </p>
                            {isLoading ? (
                                <div className="skeleton rounded-lg h-6 w-10 mt-3"></div>
                            ) : (
                                <p className="text-header text-lg sm:text-xl">
                                    {formData?.fluency}
                                </p>
                            )}
                        </div>
                        <div className="mb-3 mx-auto flex justify-between max-w-xs">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Comprehension
                            </p>
                            {isLoading ? (
                                <div className="skeleton rounded-lg h-6 w-10 mt-3"></div>
                            ) : (
                                <p className="text-header text-lg sm:text-xl">
                                    {formData?.comprehension}
                                </p>
                            )}
                        </div>
                        {/* <div className="mb-3 text-center">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Result Asessment
                            </p>
                            {isLoading ? (
                                <div className="flex justify-center items-center mt-3">
                                    <div className="skeleton rounded-lg h-6 w-36"></div>
                                </div>
                            ) : (
                                <p className="text-header text-base sm:text-lg">
                                    Have a good implementation, need some
                                    excercise and practice
                                </p>
                            )}
                        </div> */}
                    </div>
                    <div className="flex flex-col gap-2 justify-center mt-3 sm:flex-row">
                        {isLoading ? (
                            <>
                                <div className="skeleton rounded-lg h-10 w-28"></div>
                                <div className="skeleton rounded-lg h-10 w-28"></div>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={`/class/${id}/${studentId}`}
                                    className="btn btn-ghost border-gray-300 rounded-md py-2 px-3 text-sm h-fit min-h-fit"
                                    onClick={() =>
                                        localStorage.removeItem(
                                            "formDataAssessment"
                                        )
                                    }
                                >
                                    Discard{" "}
                                    <span className="material-symbols-outlined filled !text-xl !leading-4">
                                        {" "}
                                        close
                                    </span>
                                </Link>
                                {/* <button
                                    type="button"
                                    className="btn btn-success text-white py-2 px-3 text-sm h-fit min-h-fit"
                                >
                                    Export as Excel
                                    <Image
                                        src={"/static/images/icons/excel.svg"}
                                        alt="Excel icon"
                                        width={20}
                                        height={20}
                                        className="h-5 w-5"
                                    />
                                </button> */}
                                <Button
                                    text="Save"
                                    icon="save"
                                    textPosition="left"
                                    type="primary"
                                    onClick={saveAssessment}
                                    disabled={isLoading || isLoadingSubmit}
                                />
                            </>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
