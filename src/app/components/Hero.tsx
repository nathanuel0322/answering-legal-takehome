import React from "react";
import Image from "next/image";
import Button from "./Button";
import { useMediaQuery } from "react-responsive";

const Hero = () => {
    const isMobile = useMediaQuery({ maxWidth: 640 });
    return isMobile ? (
        <div className="w-full text-center">
            <div className="relative w-full h-[300px]">
                <Image src="/images/LandingHeroMobile.jpg" alt="Hero Image" layout="fill" objectFit="cover" />
            </div>
            <div className="w-full flex flex-col gap-4 bg-primary px-4 py-8 items-center">
                <div className="flex flex-row w-fit items-center gap-6">
                    <h2 className="text-h3">Excellent 4.84</h2>
                    <div>
                        <h2 className="text-[#FFA130] text-h2 tracking-widest">★★★★★</h2>
                        <h3 className="text-xl font-medium">based on 230 reviews</h3>
                    </div>
                </div>
                <h2 className="text-h2">We're more than an answering service</h2>
                <p className="text-subtitle2">
                    Answering Legal has everything you need to make sure your firm never misses another opportunity.
                </p>
                <Button className="w-full">See our pricing</Button>
            </div>
        </div>
    ) : (
        <div className="h-[110vh] w-full relative">
            <div className="relative w-full h-full">
                <Image src="/images/LandingHero.jpg" alt="Hero Image" layout="fill" objectFit="cover" />
            </div>
            <div className="pl-40 py-12 w-4/5 flex flex-col gap-4 absolute top-0 md:w-3/5 xl:w-1/2">
                <h1 className="font-bold text-5xl">We're more than an answering service</h1>
                <p className="text-subtitle1">
                    Answering Legal has everything you need to make sure your firm never misses another opportunity.
                </p>
                <div className="flex flex-col w-fit">
                    <h2 className="text-h2">Excellent 4.84</h2>
                    <p className="text-[#FFA130] font-bold text-5xl tracking-widest">★★★★★</p>
                    <p className="font-medium text-xl">based on 230 reviews</p>
                </div>
                <Button className="text-subtitle1 tracking-wide px-6 !py-2">See our pricing</Button>
            </div>
        </div>
    );
};

export default Hero;
