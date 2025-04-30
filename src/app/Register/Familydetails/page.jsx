import LoginNavbar from "@/app/Folder/anthernavbarloginpage";
import Familyrelationship from "./Formdesign/page";
import ProgressBar from "../../components/ProgressBar"; // Import the progress bar component

export default function Loginpagecomponets() {
     return (
        <>
        <LoginNavbar/>
        <ProgressBar currentStep={3} totalSteps={10} /> 
        <Familyrelationship/>
        </>
    );

}