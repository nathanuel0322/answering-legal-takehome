import React from "react";
import { FaChevronDown } from "react-icons/fa";
import Image from "next/image";
import Button from "./Button";

import styles from "./Header.module.css";

const tabs = [
    { label: "Products", hasDropdown: true },
    { label: "About", hasDropdown: true },
    { label: "Resources", hasDropdown: true },
    { label: "Pricing", hasDropdown: false },
];

const Header = () => {
    return (
        <header className="flex items-center justify-between h-[7.5vh] bg-custombg w-full sm:h-[15vh] sm:px-8">
            {/* Left: Icon */}
            <div className="flex items-center">
                <Image src="/images/AnsweringLegalTM_Blue.png" alt="Logo" width={293} height={48} />
            </div>

            {/* Center: Tabs */}
            <nav className="gap-8 items-center hidden flex-wrap justify-center md:flex">
                {tabs.map((tab) => (
                    <div
                        key={tab.label}
                        className="flex items-center font-semibold text-xl cursor-pointer text-primary hover:text-accent"
                    >
                        <span>{tab.label}</span>
                        {tab.hasDropdown && <FaChevronDown size={12} className="ml-1" />}
                    </div>
                ))}
            </nav>

            {/* Right: Search + Button */}
            <div className="flex-col justify-end gap-2 items-end hidden md:flex ">
                <div className="flex items-center gap-4">
                    {/* Support <a> tag */}
                    <a href="#" className="text-customgray text-body2 underline">
                        Support
                    </a>
                    {/* Phone call to (631) 686-9700 */}
                    <a href="tel:(631) 686-9700" className="font-semibold text-xl text-accent whitespace-nowrap">
                        (631) 686-9700
                    </a>
                </div>
                <div className="flex items-center gap-4">
                    <Image src="/icons/Search.svg" alt="Search" width={40} height={40} className="cursor-pointer" />
                    <Button type="button">Try for free</Button>
                </div>
            </div>

            <div className="md:hidden">
                <div className={styles.hamburger}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </header>
    );
};

export default Header;
