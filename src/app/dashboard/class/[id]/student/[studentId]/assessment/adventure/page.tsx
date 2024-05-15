"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const Page = () => {
    const { id, studentId } = useParams();

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">
                            Assessment Alphabets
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
                                <div className="mt-2 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                    <div>
                                        <input
                                            id="aplhabet1"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet1"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet2"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet2"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/b.png"
                                                }
                                                alt="B"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">B</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet3"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet3"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/C.png"
                                                }
                                                alt="C"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet4"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet4"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet5"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet5"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet6"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet6"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-3">
                                <p>Letter Yet Learned</p>
                                <div className="mt-2 max-h-80 overflow-y-scroll grid gap-2 grid-cols-5 sm:grid-cols-6">
                                    <div>
                                        <input
                                            id="aplhabet7"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet7"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet8"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet8"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">B</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet9"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet9"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet10"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet10"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet11"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet11"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
                                    <div>
                                        <input
                                            id="aplhabet12"
                                            type="checkbox"
                                            className="hidden peer"
                                            name="alphabet"
                                        />
                                        <label
                                            htmlFor="aplhabet12"
                                            className="inline-flex flex-col transition-all duration-150 ease-in-out items-center h-fit w-full justify-between overflow-hidden text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer  peer-checked:border-cyan-600 hover:text-gray-600  peer-checked:text-gray-600 hover:bg-gray-50 "
                                        >
                                            <Image
                                                src={
                                                    "/static/images/sibi/a.png"
                                                }
                                                alt="A"
                                                width={100}
                                                height={100}
                                                className="!h-fit !w-full block object-cover bg-center"
                                            />
                                            <p className="text-center">A</p>
                                        </label>
                                    </div>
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
                                    />
                                </label>
                                <div className="flex justify-end gap-2">
                                    <button
                                        type="button"
                                        className="btn btn-outline btn-error rounded-md py-2 px-3 text-sm h-fit min-h-fit hover:!text-white"
                                    >
                                        Cancel
                                        <span className="material-symbols-outlined !text-xl !leading-4">
                                            cancel
                                        </span>
                                    </button>
                                    <Link
                                        href={`/dashboard/class/${id}/student/${studentId}/assessment/adventure/result`}
                                        className="btn btn-primary rounded-md text-white py-2 px-3 text-sm h-fit min-h-fit"
                                    >
                                        See Result
                                        <span className="material-symbols-outlined !text-xl !leading-4">
                                            assignment_turned_in
                                        </span>
                                    </Link>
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
