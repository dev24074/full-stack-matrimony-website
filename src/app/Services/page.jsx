"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Folder/NavBardesign";

export default function Loginpagecomponets() {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
 useEffect(() => {
    setIsClient(true); 
    const user = localStorage .getItem("jwtToken"); 

    if (!user) {
      router.push("/login"); 
    }
  }, []);

  if (!isClient) return null; 

  return (
    <>
      <Navbar />
      <br/>

      Jointhe
    
    </>
  );
}
