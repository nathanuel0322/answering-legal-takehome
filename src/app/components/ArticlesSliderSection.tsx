import React from "react";
import AwesomeSlider from "react-awesome-slider";
import "react-awesome-slider/dist/styles.css";
import Slide from "./Slide";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import Button from "./Button";

const ArticlesSliderSection = () => (
    <div className="flex flex-col items-center gap-4 w-11/12 text-dark mt-[7.5vh] sm:w-10/12 lg:mt-[20vh]">
        <h2 className="text-h2 text-center">Want to learn more? Read our articles on legal intake.</h2>
        <AwesomeSlider
            bullets={false}
            media={[{ children: <Slide /> }, { children: <Slide /> }, { children: <Slide /> }]}
            organicArrows={false}
            buttonContentLeft={<FaChevronLeft size={32} color="#000" />}
            buttonContentRight={<FaChevronRight size={32} color="#000" />}
            mobileTouch={false}
        />
        <Button>Go to blog</Button>
    </div>
);

export default ArticlesSliderSection;
