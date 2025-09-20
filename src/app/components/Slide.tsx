import Image from "next/image";
import { useMediaQuery } from "react-responsive";

const articles = [
    {
        image: "/images/Article_img_placeholder.jpg",
        category: "LAWYER WELLNESS",
        date: "June 6, 2024",
        title: "How Viable Is Remote Work For Lawyers?",
        excerpt:
            "This month on the Answering Legal blog, we’ll be covering remote work in the legal world. Since the rapid adaptations required by quarantine during the COVID-19 pandemic, remote work has steadily been on the rise across all sectors of the economy, both private and public.",
        link: "#",
    },
    {
        image: "/images/Article_img_placeholder.jpg",
        category: "LAWYER WELLNESS",
        date: "June 6, 2024",
        title: "How Viable Is Remote Work For Lawyers?",
        excerpt:
            "This month on the Answering Legal blog, we’ll be covering remote work in the legal world. Since the rapid adaptations required by quarantine during the COVID-19 pandemic, remote work has steadily been on the rise across all sectors of the economy, both private and public.",
        link: "#",
    },
    {
        image: "/images/Article_img_placeholder.jpg",
        category: "LAWYER WELLNESS",
        date: "June 6, 2024",
        title: "How Viable Is Remote Work For Lawyers?",
        excerpt:
            "This month on the Answering Legal blog, we’ll be covering remote work in the legal world. Since the rapid adaptations required by quarantine during the COVID-19 pandemic, remote work has steadily been on the rise across all sectors of the economy, both private and public.",
        link: "#",
    },
];

function ArticleCard({
    image,
    category,
    date,
    title,
    excerpt,
    link,
    numToShow,
}: (typeof articles)[0] & { numToShow: number }) {
    let widthClass = "w-full";
    if (numToShow === 2) widthClass = "w-1/2";
    else if (numToShow === 3) widthClass = "w-1/3";

    return (
        <div className={`${widthClass} articlecard bg-white p-3 rounded-2xl flex flex-col gap-2`}>
            <div className="relative h-48 mb-2">
                <Image src={image} alt="" fill className="rounded-[20px] !relative object-cover" />
            </div>
            <p className="text-subtitle2 text-accent">{category}</p>
            <div className="flex items-center gap-2 h-auto">
                <div className="h-full w-0.5 bg-info rounded-2xl" />
                <div className="flex flex-col">
                    <p className="text-subtitle2 text-customgray">{date}</p>
                    <p className="text-subtitle1 text-black">{title}</p>
                </div>
            </div>
            <p className="line-clamp-4">{excerpt}</p>
            <a href={link} className="text-accent text-subtitle2">
                [Read More&gt;]
            </a>
        </div>
    );
}

export default function Slide() {
    const isSm = useMediaQuery({ maxWidth: 640 });
    const isMd = useMediaQuery({ minWidth: 641, maxWidth: 1023 });

    let numToShow = 3;
    if (isSm) numToShow = 1;
    else if (isMd) numToShow = 2;

    return (
        <div className="flex flex-row gap-5 px-3">
            {articles.slice(0, numToShow).map((article, idx) => (
                <ArticleCard key={idx} {...article} numToShow={numToShow} />
            ))}
        </div>
    );
}
