type AlertBannerRules = {
    text: string;
    icon?: string;
    className?: string;
    color?: "default" | "info" | "warning" | "error";
};

const colorList = {
    default: "bg-cyan-100 border-cyan-600",
    info: "bg-sky-100 border-sky-600",
    warning: "bg-yellow-100 border-yellow-600 text-yellow-600",
    error: "bg-red-100 border-red-600 text-red-600",
};

const AlertBanner = ({
    text,
    icon = "info",
    className,
    color = "default",
}: AlertBannerRules) => {
    return (
        <div
            role="alert"
            className={`alert rounded-lg ${colorList[color]} ${className}`}
        >
            <span className="material-symbols-outlined !text-xl !leading-[0]">
                {icon}
            </span>
            <span>{text}</span>
        </div>
    );
};

export default AlertBanner;
