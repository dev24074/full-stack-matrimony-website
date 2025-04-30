'use client'
import Navbar from "@/app/Folder/anthernavbarloginpage";
import Partnerpreferences from "./Formdesign/page";
import ProgressBar from "@/app/components/ProgressBar";

export default function Loginpagecomponets() {
    return (
        <>
            <Navbar />
                            <ProgressBar currentStep={7} totalSteps={10} />
            
            <Partnerpreferences />
        </>
    );
}