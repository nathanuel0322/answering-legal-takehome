import { Montserrat } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
});

export const metadata: Metadata = {
    title: "Nathanuel's Answering Legal Take Home",
    description: "A simple landing page with a contact form",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={montserrat.className}>
            <body className="antialiased">{children}</body>
        </html>
    );
}
