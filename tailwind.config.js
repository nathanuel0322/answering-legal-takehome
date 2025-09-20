/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,ts,jsx,tsx}", "./src/app/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-montserrat)", "sans-serif"],
            },
            fontSize: {
                h1: ["64px", { fontWeight: "700" }],
                h2: ["32px", { fontWeight: "700" }],
                h3: ["24px", { fontWeight: "700" }],
                subtitle1: ["24px", { fontWeight: "600" }],
                subtitle2: ["16px", { fontWeight: "600" }],
                body1: ["16px", { fontWeight: "400" }],
                body2: ["20px", { fontWeight: "400", lineHeight: "32px" }],
                small: ["12px", { fontWeight: "600" }],
            },
            colors: {
                primary: "#161641",
                secondary: "#162B53",
                accent: "#0360E6",
                info: "#3CCED7",
                light: "#CDDFFA",
                success: "#D2EDEF",
                customgray: "#999999",
                dark: "#141414",
                custombg: "#F7F5F5",
            },
        },
    },
    plugins: [],
};
