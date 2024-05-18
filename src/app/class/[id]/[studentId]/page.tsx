"use client";

import Button from "@/components/elements/buttons/Button";
import Dropdown from "@/components/elements/buttons/Dropdown";
import Link from "next/link";
import {
    useParams,
    usePathname,
    useRouter,
    useSearchParams,
} from "next/navigation";
import { useEffect, useState } from "react";
import Banner from "@/components/elements/banners/Banner";
import useSWR from "swr";
import { fetcher } from "@/utils/db/fetcher";
import { toast } from "sonner";
import AssessmentAdventuresList from "@/components/elements/content/AssessmentAdventuresList";
import AssessmentAlphabetsList from "@/components/elements/content/AssessmentAlphabetsList";
import AssessmentNumbersList from "@/components/elements/content/AssessmentNumbersList";

const Page = () => {
    const [currentPos, setCurrentPos] = useState("alphabet");
    const router = useRouter();
    const searchParams = useSearchParams();
    const { id, studentId } = useParams();
    const pathname = usePathname();
    const type = searchParams.get("type");

    if (!id || !studentId) {
        toast.error("Something went wrong");
        router.push("/");
    }

    const dropdownClassItems = [
        {
            icon: "abc",
            text: "Assessment Alphabet",
            type: "default",
            url: `/class/${id}/${studentId}/alphabet`,
        },
        {
            icon: "123",
            text: "Assessment Numeric",
            type: "default",
            url: `/class/${id}/${studentId}/numeric`,
        },
        {
            icon: "landscape",
            text: "Assessment Adventure",
            type: "default",
            url: `/class/${id}/${studentId}/adventure`,
        },
    ];

    const { data, error, isLoading } = useSWR(
        `/api/silar_classes/${id}/student/${studentId}`,
        fetcher
    );

    if (!isLoading && data?.student?.classCode !== id) {
        router.back();
    }

    const asesmen = {
        adventure: (
            <AssessmentAdventuresList
                key={1}
                data={data?.student}
                isLoading={isLoading}
                error={error}
            />
        ),
        alphabet: (
            <AssessmentAlphabetsList
                key={2}
                data={data?.student}
                isLoading={isLoading}
                error={error}
            />
        ),
        numeric: (
            <AssessmentNumbersList
                key={3}
                data={data?.student}
                isLoading={isLoading}
                error={error}
            />
        ),
    };

    const positions = {
        alphabet: {
            next: "numeric",
            prev: "adventure",
            leftText: "Assessmen Adventure",
            rightText: "Assessmen Numeric",
        },
        numeric: {
            next: "adventure",
            prev: "alphabet",
            leftText: "Assessmen Alphabet",
            rightText: "Assessmen Adventure",
        },
        adventure: {
            next: "alphabet",
            prev: "numeric",
            leftText: "Assessmen Numeric",
            rightText: "Assessmen Alphabet",
        },
    };

    const getPosition = (direction: "left" | "right") => {
        const newPos =
            direction === "left"
                ? positions[currentPos as keyof typeof positions].prev
                : positions[currentPos as keyof typeof positions].next;
        setCurrentPos(newPos);
        router.push(`${pathname}?type=${newPos}`);
    };

    useEffect(() => {
        if (
            type &&
            type !== "alphabet" &&
            type !== "numeric" &&
            type !== "adventure"
        ) {
            router.push(`/class/${id}/${studentId}?type=alphabet`);
        }
    }, []);

    return (
        <main className="relative min-h-screen left-0 w-full transition-all duration-500 ease-in-out z-0 top-0 p-4 sm:group-[.open]:w-[calc(100%_-_250px)] sm:group-[.open]:left-[250px] sm:left-[78px] sm:w-[calc(100%_-_78px)]">
            <section className="mx-auto max-w-7xl mb-4">
                <Banner
                    textMain={data?.student?.name || "Student Name"}
                    textSecondary="Assessment History"
                />
                <div className="flex justify-between items-center my-3">
                    <Link
                        href={`/class/${id}`}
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
                        : asesmen[currentPos as keyof typeof asesmen]}
                    <div className="flex justify-between items-center">
                        <Button
                            text={
                                positions[currentPos as keyof typeof positions]
                                    .leftText
                            }
                            icon="chevron_left"
                            textPosition="right"
                            onClick={() => getPosition("left")}
                        />
                        <Button
                            text={
                                positions[currentPos as keyof typeof positions]
                                    .rightText
                            }
                            icon="chevron_right"
                            onClick={() => getPosition("right")}
                        />
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
