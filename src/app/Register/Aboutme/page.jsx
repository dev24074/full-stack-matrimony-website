"use client"
import Aboutmecontents from "./Formdesign/Aboutformdesign";
import LoginNavbar from "../../Folder/anthernavbarloginpage";
import ProgressBar from "../../components/ProgressBar"; // Import the progress bar component

export default function Loginpagecomponets() {
     return (
        <>
        <LoginNavbar/>
        <ProgressBar currentStep={5} totalSteps={10} /> {/* Add progress bar */}
        <Aboutmecontents/>
        </>
    );

}