import Image from "next/image";

const Page = () => {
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
                <div>
                    <p className="text-header my-3">Assessment Result</p>
                    <div className="border border-gray-300 p-2 rounded-lg">
                        <div className="mx-auto mt-4 w-fit">
                            <div
                                className="text-center text-primary radial-progress [--size:8rem] [--value:82]"
                                role="progressbar"
                            >
                                <span className="text-gray-800">
                                    <p className="-mb-2 text-xl font-semibold tracking-tight">
                                        82%
                                    </p>
                                    <p className="text-xs sm:text-sm">
                                        Awesome
                                    </p>
                                </span>
                            </div>
                        </div>
                        <div className="my-5 text-center">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Letter to be tested
                            </p>
                            <p className="text-header text-lg sm:text-xl">
                                A, B, C and F
                            </p>
                        </div>
                        <div className="max-w-3xl mx-auto grid grid-cols-2 gap-2 mb-3 text-center group-[.open]:text-center group-[.open]:grid-cols-2 sm:text-start sm:grid-cols-4 lg:group-[.open]:text-start lg:group-[.open]:grid-cols-4">
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Student
                                </p>
                                <p className="text-header text-lg sm:text-xl">
                                    Wawan Ckre
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Letter Learned
                                </p>
                                <p className="text-header text-lg sm:text-xl">
                                    24
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Tested Letters
                                </p>
                                <p className="text-header text-lg sm:text-xl">
                                    5
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                    Assessment Date
                                </p>
                                <p className="text-header text-lg sm:text-xl">
                                    14 April 2024
                                </p>
                            </div>
                        </div>
                        <div className="mb-3 mx-auto flex justify-between max-w-xs">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Clarity of Sign
                            </p>
                            <p className="text-header text-lg sm:text-xl">86</p>
                        </div>
                        <div className="mb-3 mx-auto flex justify-between max-w-xs">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Fluency
                            </p>
                            <p className="text-header text-lg sm:text-xl">60</p>
                        </div>
                        <div className="mb-3 mx-auto flex justify-between max-w-xs">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Comprehension
                            </p>
                            <p className="text-header text-lg sm:text-xl">86</p>
                        </div>
                        <div className="mb-3 text-center">
                            <p className="text-gray-400 text-xs sm:text-sm -mb-2">
                                Result Asessment
                            </p>
                            <p className="text-header text-base sm:text-lg">
                                Have a good implementation, need some excercise
                                and practice
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 justify-center mt-3 sm:flex-row">
                        <button
                            type="button"
                            className="btn btn-error text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Discard
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                cancel
                            </span>
                        </button>
                        <button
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
                        </button>
                        <a
                            href="class-detil.html"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Save
                            <span className="material-symbols-outlined !text-xl !leading-4">
                                save
                            </span>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Page;
