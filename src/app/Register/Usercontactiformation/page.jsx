import Contactformdesign from "./formdesign/contactform";
import ProgressBar from "../../components/ProgressBar"; // Import the progress bar component
import LoginNavbar from "@/app/Folder/anthernavbarloginpage";

export default function Loginpagecomponets() {
     return (
        <>
                        <LoginNavbar/>
        <ProgressBar currentStep={4} totalSteps={10} /> {/* Add progress bar */}
        <Contactformdesign/>
        </>
    );

}