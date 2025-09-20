export default function Footer() {
    const footerColumns = [
        {
            title: "Our Service",
            links: [
                "Who We Serve",
                "FAQ",
                "Tutorials",
                "What Is An Answering Service?",
                "What Is A Legal Intake Receptionist?",
                "What Is A Virtual Receptionist?",
            ],
        },
        {
            title: "Company",
            links: ["Meet The Team", "Our Authors"],
        },
        {
            title: "Partnerships",
            links: ["Integrations", "Affiliate Program"],
        },
        {
            title: "Resources",
            links: [
                "Blog",
                "Podcast",
                "Videos",
                "Let's Talk Legal",
                "Marketing",
                "The Answering Legal",
                "Book Club",
                "Top Legal Softwares",
            ],
        },
        {
            title: "Support",
            links: [
                "Contact Us",
                "Submit a Ticket",
                "Privacy Policy",
                "Terms of Service",
                "Employment",
                "Opportunities",
            ],
        },
        {
            title: "Follow Us",
            links: ["Twitter", "Facebook", "Instagram", "LinkedIn"],
        },
    ];

    return (
        <div className="flex justify-center bg-primary flex-col w-full items-center">
            <div className="w-11/12 text-center flex flex-col gap-2 sm:w-2/5">
                <h3 className="text-h3">
                    Have questions? Our team is here to help. Call{" "}
                    <span className="whitespace-nowrap">631-400-8888</span>
                </h3>
                <p className="font-extrabold text-[12px] uppercase text-info tracking-wider">
                    MONDAY TO FRIDAY FROM 9 AM TO 7 PM EST.
                </p>
            </div>
            {/* 6 columns for xl and up */}
            <div className="hidden xl:grid grid-cols-6 gap-6 py-8 w-full max-w-6xl border-t-2 border-[#2c2c82] border-b-2 my-8">
                {footerColumns.map((col) => (
                    <div key={col.title}>
                        <p className="text-subtitle1 mb-2">{col.title}</p>
                        <ul className="space-y-2 text-sm">
                            {col.links.map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:underline">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            {/* 2x3 grid of just titles for <1280px */}
            <div
                id="footer-titles"
                className="grid grid-cols-2 grid-rows-3 gap-1 py-8 w-full max-w-11/12 border-t-2 border-[#2c2c82] border-b-2 my-8 sm:gap-6 xl:hidden"
            >
                {footerColumns.map((col) => (
                    <div key={col.title} className="flex items-center justify-center">
                        <p className="text-subtitle1 text-center">{col.title}</p>
                    </div>
                ))}
            </div>
            <p className="text-center text-sm mb-4 uppercase font-extrabold tracking-wider">
                © 2024 ANSWERING LEGAL · ALL RIGHTS RESERVED
            </p>
        </div>
    );
}
