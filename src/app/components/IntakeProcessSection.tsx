import React from "react";
import Image from "next/image";
import Button from "./Button";

const IntakeProcessSection = () => (
    <div className="flex flex-col-reverse w-11/12 sm:flex-row sm:w-8/12 lg:mt-[20vh]">
        <div className="w-full text-dark sm:w-1/2">
            <h2 className="text-h2">Design your perfect legal intake process</h2>
            <div className="w-full bg-info h-0.5 rounded-[10px] my-3" />
            <p>
                Get everything you need out of every new client call. The virtual receptionists at our legal intake call
                center will use your unique specifications to perform a legal intake for every new client caller.
            </p>
            <Button className="px-6 !py-2 tracking-wide mt-[2vh]">See our pricing</Button>
        </div>
        <div className="w-full relative min-h-[300px] sm:w-3/5">
            <Image src="/images/Receptionist_IMG.png" alt="Intake Process" fill className="object-contain" />
        </div>
    </div>
);

export default IntakeProcessSection;
