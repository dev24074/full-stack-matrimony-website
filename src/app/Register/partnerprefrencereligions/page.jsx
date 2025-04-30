"use client"
import Navbar from "@/app/Folder/anthernavbarloginpage";
import ReligionRelatedPreferenced from "./Form/formdesign";
import ProgressBar from "@/app/components/ProgressBar";
export default function Loginpagecomponets() {
     return (
        <>
        <Navbar/>
            
                            <ProgressBar currentStep={8} totalSteps={10} />

        <ReligionRelatedPreferenced/>
        </>
    );

}