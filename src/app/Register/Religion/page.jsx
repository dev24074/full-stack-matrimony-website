"use client"
import { useRouter } from "next/navigation";
import LoginNavbar from "../../Folder/anthernavbarloginpage";
import Religion from "./Design/form";
import { useEffect, useState } from "react";
import ProgressBar from "@/app/components/ProgressBar";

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
      <LoginNavbar />
      <div>
        <ProgressBar  currentStep={2.5} totalSteps={10} />
        <Religion />
      </div>
    </>
    
    );

}