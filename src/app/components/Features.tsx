import React from "react";
import { FeatureBox } from "./FeatureBox";

const features = [
    {
        icon: "/icons/AL_2ColorIcon-AnsweringService.svg",
        alt: "Answering Service",
        title: "Legal answering service",
        description: "With 24/7 legal intake, you’ll never miss a potential client’s call.",
    },
    {
        icon: "/icons/AL_2ColorIcon-Chatbot.svg",
        alt: "Chatbot",
        title: "AI intake chatbot",
        description: "Turn web leads into clients with a chatbot powered by the latest in AI technology.",
    },
    {
        icon: "/icons/AL_2ColorIcon-LVCv2.svg",
        alt: "Live Translation",
        title: "Live translation services",
        description: "Break through the language barrier and schedule video conferences with live interpreters.",
    },
];

const Features = () => (
    <div className="flex flex-col items-center gap-8 w-10/12 text-center py-16 text-dark z-50 lg:-my-[26vh] lg:py-0">
        <h2 className="text-h3 md:text-h2 lg:text-white">Here’s what we can do for your law firm</h2>
        <div className="w-full bg-info h-0.5 rounded-[10px]" />
        <div className="flex justify-center gap-8 flex-col sm:flex-row">
            {features.map((feature) => (
                <FeatureBox key={feature.title} {...feature} />
            ))}
        </div>
    </div>
);

export default Features;
