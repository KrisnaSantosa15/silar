"use client";

import Button from "@/components/elements/buttons/Button";
import Dropdown from "@/components/elements/buttons/Dropdown";
import AssemenAlphabetsList from "@/components/elements/content/AsesmenAlphabetsList";
import AssemenAdventureList from "@/components/elements/content/AsesmenAdventureList";
import AssemenNumericList from "@/components/elements/content/AsesmenNumericList";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { id, studentId } = useParams();
    const type = searchParams.get("type");

    const dropdownClassItems = [
        {
            icon: "abc",
            text: "Asesmen Alfabet",
            type: "default",
            url: "#",
        },
        {
            icon: "123",
            text: "Asesmen Numerik",
            type: "default",
            url: "#",
        },
        {
            icon: "landscape",
            text: "Asesmen Adventure",
            type: "default",
            url: "#",
        },
    ];

    const asesmen = {
        adventure: <AssemenAdventureList key={1} />,
        alphabets: <AssemenAlphabetsList key={2} />,
        numeric: <AssemenNumericList key={3} />,
    };

    useEffect(() => {
        if (
            type &&
            type !== "alphabets" &&
            type !== "numeric" &&
            type !== "adventure"
        ) {
            router.push(
                `/dashboard/class/${id}/student/${studentId}?type=alphabets`
            );
        }
    }, []);

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <div className="rounded-lg p-4 w-full flex items-center bg-gradient-to-r from-cyan-400 to-cyan-600 h-28 sm:h-36">
                    <div>
                        <p className="text-white text-sm -mb-1">Student</p>
                        <p className="font-semibold tracking-tight text-xl text-white">
                            Akmal Wirajo - {studentId}
                        </p>
                    </div>
                </div>
                <div className="flex justify-between items-center my-3">
                    <Link
                        href={`/dashboard/class/${id}`}
                        className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                    >
                        <span className="material-symbols-outlined filled !text-xl !leading-4">
                            reply{" "}
                        </span>
                        Back
                    </Link>
                    <Dropdown
                        dropdownItems={dropdownClassItems}
                        text="Buat Asesmen"
                        textPosition="left"
                        buttonColor="primary"
                        buttonType="square"
                        icon="arrow_drop_down"
                    />
                </div>
                <div>
                    {type
                        ? asesmen[type as keyof typeof asesmen]
                        : asesmen["alphabets"]}
                    <div className="flex justify-between items-center">
                        <Button
                            text="Asesmen Alfabet"
                            icon="chevron_left"
                            textPosition="right"
                        />
                        <Button text="Asesmen Numerik" icon="chevron_right" />
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
