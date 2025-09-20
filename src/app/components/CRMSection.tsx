import React from "react";
import Image from "next/image";
import Button from "./Button";

const CRMSection = () => (
    <div className="flex w-11/12 flex-col items-center mb-[5vh] sm:flex-row sm:w-9/12 lg:mt-[40vh]">
        <div className="w-11/12 relative min-h-[300px] sm:w-3/5">
            <Image src="/images/CRM-Graphic.png" alt="CRM" fill className="object-contain" />
        </div>
        <div className="w-full text-dark sm:w-1/2">
            <h2 className="text-h2">Your data's in good hands</h2>
            <div className="w-full bg-info h-0.5 rounded-[10px] my-3" />
            <p>Our partnership with your CRM enables a seamless flow of information.</p>
            <div className="flex flex-row items-center gap-4 my-4">
                <Image src="/icons/check-icon.svg" alt="Check" width={24} height={24} />
                <span>Answering Legal’s receptionists take down exactly the information you need.</span>
            </div>
            <div className="flex flex-row items-center gap-4 my-4">
                <Image src="/icons/check-icon.svg" alt="Check" width={24} height={24} />
                <span>
                    Through native API integrations with our proprietary software, we make sure it’s immediately where
                    you need it to be.
                </span>
            </div>
            <div className="flex flex-row items-center gap-4 my-4">
                <Image src="/icons/check-icon.svg" alt="Check" width={24} height={24} />
                <span>All you’ll have to do is open your CRM and follow up to secure your new client’s business.</span>
            </div>
            <Button className="px-6 !py-2 tracking-wide">See our pricing</Button>
        </div>
    </div>
);

export default CRMSection;
