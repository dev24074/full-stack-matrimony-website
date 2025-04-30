import ProgressBar from "@/app/components/ProgressBar";
import InterestsSection from "./FormDesign/From";
import LoginNavbar from "@/app/Folder/anthernavbarloginpage";
export default function Loginpagecomponets() {
     return (
    <>
    <div style={{ position: "sticky", top: 0 ,zIndex: 1000}}>
    <LoginNavbar />
    </div>
   
    <ProgressBar currentStep={9} totalSteps={10} />
    <InterestsSection/>

    </>
    );

}