type BannerRules = {
    textMain: string;
    textSecondary: string;
    className?: string;
    color?: "default" | "info" | "success" | "warning" | "error";
};

const colorList = {
    default: "from-cyan-400 to-cyan-600",
    info: "from-sky-400 to-sky-600",
    success: "from-green-400 to-green-600",
    warning: "from-yellow-400 to-yellow-600",
    error: "from-red-400 to-red-600",
};

const Banner = ({
    textMain,
    textSecondary,
    className,
    color = "default",
}: BannerRules) => {
    return (
        <div
            className={`${colorList[color]} ${className} rounded-lg p-4 w-full flex items-center bg-gradient-to-r min-h-28 sm:h-36`}
        >
            <div>
                <p className="text-white text-sm -mb-1">{textSecondary}</p>
                <p className="font-semibold tracking-tight text-xl text-white">
                    {textMain}
                </p>
            </div>
        </div>
    );
};

export default Banner;
