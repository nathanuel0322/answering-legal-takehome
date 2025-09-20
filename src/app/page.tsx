"use client";
import Header from "./components/Header";
import Features from "./components/Features";
import CRMSection from "./components/CRMSection";
import IntakeProcessSection from "./components/IntakeProcessSection";
import ArticlesSliderSection from "./components/ArticlesSliderSection";
import PricingFormSection from "./components/PricingFormSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";

export default function Home() {
    return (
        <div className="flex flex-col items-center min-h-screen bg-custombg">
            <Header />
            <Hero />
            <Features />
            <CRMSection />
            <IntakeProcessSection />
            <ArticlesSliderSection />
            <PricingFormSection />
            <Footer />
        </div>
    );
}
