import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        fontFamily: { sans: ["Inter", "sans-serif"] },
        extend: {
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [daisyui],
    daisyui: {
        themes: [
            {
                light: {
                    primary: "#038EA7",
                    "base-100": "#ffffff",
                },
            },
            {
                dark: {
                    primary: "#96EFFF",
                    "base-100": "#1d232a",
                },
            },
            "light",
            "dark",
            "cmyk",
        ],
        darkTheme: "light",
    },
};
export default config;
