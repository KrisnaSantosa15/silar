"use client";

import Button from "@/components/elements/buttons/Button";
import AlphabetCard from "@/components/elements/cards/AlphabetNumberCard";
import AlphabetNumberImageCard from "@/components/elements/cards/AlphabetNumberImageCard";
import { alphabets } from "@/types/alphabets.types";
import { Alphabet } from "@/types/alphabet.types";
import { Student } from "@/types/student.types";
import { fetcher } from "@/utils/db/fetcher";
import { dateFormatted } from "@/utils/formatDate";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import useSWR from "swr";
import { useFormik } from "formik";
import * as Yup from "yup";
import { calculateWeightedTotalScore } from "@/utils/calculateAssessmentWeight";

const validationSchema = Yup.object().shape({
    letters: Yup.string().required("Choose at least one card"),
    clarity: Yup.number()
        .min(1, "Minimum number for Clarity is 0")
        .max(100, "Maximum number for Clarity is 100")
        .required("Clarity is required"),
    fluency: Yup.number()
        .min(1, "Minimum number for fluency is 0")
        .max(100, "Maximum number for fluency is 100")
        .required("Fluency is required"),
    comprehension: Yup.number()
        .min(1, "Minimum number for Comprehension is 0")
        .max(100, "Maximum number for Comprehension is 100")
        .required("Comprehension is required"),
});

const Page = () => {
    // const [letter, setLetter] = useState("");
    const router = useRouter();
    const [letters, setLetters] = useState<string[]>([]);
    const { id, studentId } = useParams();

    const { data, error, isLoading } = useSWR(
        `/api/silar_classes/${id}/student/${studentId}`,
        fetcher
    );
    const student: Student = data?.student;
    const alphabets: Alphabet[] = student?.alphabets;

    if (!isLoading && data?.student?.classCode !== id) {
        router.back();
    }
    // if (!isLoading && !error && letters.length === 0) {
    //     toast.warning("Choose at least one of the card!");
    // }

    const addLetter = (newLetter: string) => {
        setLetters((prevLetters) => {
            let updatedLetters: string[]; // Declare the variable type
            if (prevLetters.includes(newLetter)) {
                // Remove the letter
                updatedLetters = prevLetters.filter(
                    (letter) => letter !== newLetter
                );
                formik.setFieldValue(
                    "testedLetters",
                    formik.values.testedLetters - 1
                );
            } else {
                // ADD LETTER
                updatedLetters = [...prevLetters, newLetter];
                formik.setFieldValue(
                    "testedLetters",
                    formik.values.testedLetters + 1
                );
            }
            // SORT
            updatedLetters.sort();
            formik.setFieldValue("letters", updatedLetters.join(", "));
            return updatedLetters;
        });
    };
    const formattedLetters = letters.join(", ");

    const getMissingAlphabets = (alphabets: Alphabet[]) => {
        const allAlphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        const existingAlphabets = alphabets.map(
            (item: Alphabet) => item.alphabet
        );

        const missingAlphabets = allAlphabets.filter(
            (letter) => !existingAlphabets.includes(letter as alphabets)
        );
        return missingAlphabets;
    };
    const missingAlphabets = alphabets && getMissingAlphabets(alphabets);

    const formik = useFormik({
        initialValues: {
            type: "alphabet",
            letters: "",
            fluency: 0,
            clarity: 0,
            comprehension: 0,
            missingLetters: missingAlphabets.length,
            testedLetters: 0,
        },
        validationSchema,
        onSubmit: async (values) => {
            // console.log(values);
            // setFormData(values);
            // formik.setFieldValue(
            //     "result",
            //     calculateWeightedTotalScore({
            //         fluency: values.fluency,
            //         clarity: values.clarity,
            //         comprehension: values.comprehension,
            //     })
            // );
            localStorage.setItem("formDataAssessment", JSON.stringify(values));
            router.push(`/class/${id}/${studentId}/result`);
        },
    });

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">
                            Assessment Alphabets
                        </p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            {student?.name || "Student Name"}
                        </p>
                    </div>
                </div>

                <Link
                    href={`/class/${id}/${studentId}`}
                    className="btn btn-ghost border-gray-300 rounded-md mt-3 py-2 px-3 text-sm h-fit min-h-fit"
                >
                    <span className="material-symbols-outlined filled !text-xl !leading-4">
                        reply{" "}
                    </span>
                    Back
                </Link>

                <div className="grid gap-4 mt-3 grid-cols-1 group-[.open]:grid-cols-1 sm:grid-cols-2 lg:group-[.open]:grid-cols-2">
                    <div>
                        <p className="text-header mb-2">Learning Progress</p>
                        <div className="border border-gray-300 p-2 rounded-lg group-[.open]:h-fit sm:h-full lg:group-[.open]:h-full">
                            <div>
                                <p>Letter Learned ({alphabets?.length})</p>
                                {isLoading ? (
                                    <div className="mt-2 min-h-28 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                    </div>
                                ) : (
                                    <div className="mt-2 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                        {alphabets?.map((alphabet, index) => (
                                            <AlphabetCard
                                                key={index}
                                                type="alphabet"
                                                letter={alphabet.alphabet}
                                                onClick={addLetter}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="mt-3">
                                <p>
                                    Letter Yet Learned (
                                    {missingAlphabets?.length})
                                </p>
                                {isLoading ? (
                                    <div className="mt-2 min-h-28 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                        <div className="skeleton rounded-lg"></div>
                                    </div>
                                ) : (
                                    <div className="mt-2 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                        {missingAlphabets?.map(
                                            (letter, index) => (
                                                <AlphabetNumberImageCard
                                                    key={index}
                                                    letter={letter as alphabets}
                                                />
                                            )
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="text-header mb-2">Observation Form</p>
                        <div className="border border-gray-300 p-2 py-4 rounded-lg">
                            <div className="text-center">
                                <p className="font-semibold tracking-tight">
                                    Test by observation -{" "}
                                    {dateFormatted(new Date().toISOString())}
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
                                <p className="text-header">
                                    {formattedLetters || "There's no letter"}
                                </p>
                            </div>
                            <form onSubmit={formik.handleSubmit}>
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
                                        disabled={
                                            isLoading || letters.length === 0
                                        }
                                        name="clarity"
                                        value={formik.values.clarity}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </label>
                                {formik.touched.clarity &&
                                    formik.errors.clarity && (
                                        <div className="text-red-500 text-sm">
                                            {formik.errors.clarity}
                                        </div>
                                    )}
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
                                        disabled={
                                            isLoading || letters.length === 0
                                        }
                                        name="fluency"
                                        value={formik.values.fluency}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </label>
                                {formik.touched.fluency &&
                                    formik.errors.fluency && (
                                        <div className="text-red-500 text-sm">
                                            {formik.errors.fluency}
                                        </div>
                                    )}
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
                                        disabled={
                                            isLoading || letters.length === 0
                                        }
                                        name="comprehension"
                                        value={formik.values.comprehension}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </label>
                                {formik.touched.comprehension &&
                                    formik.errors.comprehension && (
                                        <div className="text-red-500 text-sm">
                                            {formik.errors.comprehension}
                                        </div>
                                    )}
                                <div className="flex justify-end gap-2">
                                    {isLoading ? (
                                        <>
                                            <div className="skeleton rounded-lg h-9 w-24"></div>
                                            <div className="skeleton rounded-lg h-9 w-24"></div>
                                        </>
                                    ) : (
                                        <>
                                            <Link
                                                href={`/class/${id}/${studentId}`}
                                                className="btn btn-ghost border-gray-300 rounded-md py-2 px-3 text-sm h-fit min-h-fit"
                                            >
                                                Cancel
                                            </Link>

                                            <Button
                                                text="See Result"
                                                type="primary"
                                                textPosition="left"
                                                icon="assignment_turned_in"
                                                disabled={
                                                    isLoading ||
                                                    letters.length === 0
                                                }
                                                buttonType="submit"
                                            />
                                        </>
                                    )}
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
