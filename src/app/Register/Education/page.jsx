"use client"
import { useRouter } from "next/navigation";
import Educationdesign from "./formedesign/page";
import LoginNavbar from "../../Folder/anthernavbarloginpage";
import ProgressBar from "../../components/ProgressBar"; // Import the progress bar component
import { useEffect, useState } from "react";

export default function Loginpagecomponets() {
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();
  
    useEffect(() => {
      setIsClient(true); 
      const user = localStorage.getItem("jwtToken"); 
  
      if (!user) {
        router.push("/login"); 
      }
    }, []);
  
    if (!isClient) return null; 

     return (
        <>
        <LoginNavbar/>
        <ProgressBar currentStep={3.5} totalSteps={10} /> {/* Add progress bar */}
        <Educationdesign/>
        </>
    );

}