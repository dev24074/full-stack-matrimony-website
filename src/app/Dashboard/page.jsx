"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Folder/NavBardesign";
import UserProfileDesign from "./design/userdesign";
import PricingPlans from "../PaymentDetails/Form/Pacakagepagedesign";
import UserSidenavbar from "./design/UserSidnavbasr";
import Brokerpage from "./Brokerpage/page";

export default function Loginpagecomponets() {
  const [isClient, setIsClient] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    try {
      setIsClient(true); 
      const user = localStorage.getItem("jwtToken"); 

      if (!user) {
        router.push("/login"); 
      }
    } catch (error) {
      console.error("Error during useEffect execution:", error);
    }
  }, []);

  if (!isClient) return null; 

  try {
    return (
      <>
        <div style={{ position: "sticky", top: 0 ,zIndex: 1000}}>
          <Navbar />
        </div>
        
        <br/>
        <div style={{ display: "flex", flexDirection: "row" }}>
          <div style={{ height: "100vh", overflowY: "auto" }}>
            <UserSidenavbar open={open} setOpen={setOpen} /> 
          </div>
          <div className="m-5 p-2 item-center" >
            <UserProfileDesign />
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error rendering the component:", error);
    return <div>Error loading the page. Please try again later.</div>;
  }
}
