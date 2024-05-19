"use client";

import Banner from "@/components/elements/banners/Banner";
import Button from "@/components/elements/buttons/Button";
import DropdownColor from "@/components/elements/buttons/DropdownColor";
import { SilarClass } from "@/types/class.tyoes";
import { fetcher } from "@/utils/db/fetcher";
import { dropdownItemColors } from "@/utils/dropdownItemColors";
import axios from "axios";
import { useFormik } from "formik";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
    name: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .required("Name is required"),
});

const Page = () => {
    const [isLoadingSubmit, setIsLoadingSubmit] = useState<boolean>(false);
    const { id } = useParams();
    const { push } = useRouter();

    const { data, error, isLoading } = useSWR(
        `/api/silar_classes/${id}`,
        fetcher
    );

    if (!isLoading && !data?.data) {
        push(`/class/${id}`);
    }

    useEffect(() => {
        let silarClass: SilarClass = data?.data;
        if (!isLoading) {
            if (error || !data || data.status !== "success" || !silarClass) {
                toast.error("Class is not found");
                push(`/class/${id}`);
            } else {
                formik.setFieldValue("name", silarClass.name);
                formik.setFieldValue("bgColor", silarClass.bgColor);
            }
        }
    }, [data]);

    const formik = useFormik({
        initialValues: {
            name: "",
            // description:  "",
            bgColor: "Electric Lagoon",
        },
        validationSchema,
        onSubmit: async (values) => {
            setIsLoadingSubmit(true);
            await axios
                .put(`/api/silar_classes/${id}`, {
                    name: values.name,
                    bgColor: values.bgColor,
                    // teacherId: 10,
                })
                .then(() => {
                    toast.success("Class edited successfully");
                    setIsLoadingSubmit(false);
                    push(`/class/${id}`);
                })
                .catch((err) => {
                    if (err?.response.status === 400) {
                        toast.error(err?.response?.data?.message);
                    } else if (err?.response.status === 500) {
                        toast.error("Server Error");
                    } else {
                        toast.error("Something went wrong");
                    }
                    setIsLoadingSubmit(false);
                });
        },
    });

    const dropdownItems = [
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-300 to-cyan-800"></div>
                    Electric Lagoon
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Electric Lagoon");
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-300 to-purple-800"></div>
                    Royal Amethyst
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Royal Amethyst");
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-800" />
                    Sunny Delight
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Sunny Delight");
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-red-300 to-red-800" />
                    Fiery Passion
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Fiery Passion");
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-red-800" />
                    Mystic Ember
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Mystic Ember");
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-400 to-purple-800" />
                    Cosmic Twilight
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Cosmic Twilight");
            },
        },
        {
            content: (
                <>
                    <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-400 to-green-600" />
                    Toxic Jungle
                </>
            ),
            onClick: () => {
                formik.setFieldValue("bgColor", "Toxic Jungle");
            },
        },
    ];

    const dateFormatted = () => {
        const date = new Date();

        const d = new Date(date);
        const day = d.getDate();
        const month = d.toLocaleString("default", { month: "short" });
        const year = d.getFullYear();
        return `${day} ${month} ${year}`;
    };

    const getTrimmedName = (name: string) => {
        if (name?.length > 25) {
            return name.slice(0, 25) + "...";
        } else {
            return name;
        }
    };

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <Banner
                textMain="Class"
                textSecondary="Edit"
                className="mx-auto max-w-7xl mb-3"
            />

            <div className="mx-auto max-w-7xl mb-3">
                <Link href={"/"}>
                    <Button
                        text="Back"
                        textPosition="right"
                        icon="chevron_left"
                        type="ghost"
                    />
                </Link>
            </div>

            <section className="mx-auto max-w-7xl mb-4 gap-2 grid grid-cols-1 group-[.open]:grid-cols-1 sm:grid-cols-2 lg:group-[.open]:grid-cols-2">
                <div className="border border-gray-300 rounded-lg p-4">
                    <p className="text-header">Class Form</p>
                    <form onSubmit={formik.handleSubmit}>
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
                                    value={formik.values.name}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    disabled={isLoading}
                                />
                            </label>
                            {formik.touched.name && formik.errors.name && (
                                <div className="text-red-500 text-xs sm:text-sm">
                                    {formik.errors.name}
                                </div>
                            )}
                            {/* <label className="form-control">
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
                                    value={formik.values.description}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                            </label> */}
                            <div className="my-3">
                                <p className="text-sm mb-2 px-1">
                                    Change Color
                                </p>
                                <DropdownColor
                                    dropdownItems={dropdownItems}
                                    width="w-full"
                                >
                                    <div className="flex w-full justify-between items-center">
                                        <div className="flex gap-2 items-center">
                                            <div
                                                className={`w-8 h-8 rounded-md bg-gradient-to-br ${
                                                    dropdownItemColors[
                                                        formik.values.bgColor ||
                                                            "Electric Lagoon"
                                                    ]
                                                }`}
                                            ></div>
                                            {formik.values.bgColor}
                                        </div>
                                        <span className="material-symbols-outlined !text-xl !leading-[0]">
                                            expand_more
                                        </span>
                                    </div>
                                </DropdownColor>
                            </div>
                            {/* <label className="form-control w-full">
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
                            </label> */}
                        </div>
                        <div className="flex justify-end items-center gap-2">
                            <Link
                                href={"/"}
                                className="btn py-2 px-3 text-sm h-fit min-h-fit"
                            >
                                Cancel
                            </Link>
                            <Button
                                text="Edit Class"
                                disabled={isLoading || isLoadingSubmit}
                                buttonType="submit"
                            />
                        </div>
                    </form>
                </div>

                {isLoading ? (
                    <div className="skeleton w-full h-64"></div>
                ) : (
                    <div>
                        <p className="text-header">Preview</p>
                        <div className="group/class border border-gray-300 rounded-lg transition-shadow duration-200 ease-in-out hover:shadow-lg">
                            <div
                                className={`flex flex-col justify-between rounded-t-lg text-white bg-gradient-to-br ${
                                    dropdownItemColors[formik.values.bgColor]
                                } p-2 h-fit sm:h-28`}
                            >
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
                                    {getTrimmedName(formik.values.name) ||
                                        "Class Name"}
                                </p>
                            </div>
                            <div className="p-2 flex flex-col justify-between pointer-events-auto">
                                <div className="flex gap-2">
                                    <div>
                                        <p className="text-sm">Student</p>
                                        <p className="font-semibold text-xl tracking-tight">
                                            {data?.data?.student?.length || 0}
                                        </p>
                                    </div>
                                    {/* <div>
                                    <p className="text-sm">Activity</p>
                                    <p className="font-semibold text-xl tracking-tight">
                                        32
                                    </p>
                                </div> */}
                                </div>
                                <p className="text-xs text-gray-500 italic mt-3">
                                    Created {dateFormatted()}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default Page;
