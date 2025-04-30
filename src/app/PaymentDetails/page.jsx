
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Folder/NavBardesign";
import Package from "./Form/Package";

export default function Loginpagecomponets() {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true); 
    const token = localStorage.getItem("jwtToken");

    if (!token) {
      router.push("/login"); 
    }
  }, []);

  if (!isClient) return null; 

  return (
    <>
      <Navbar />
      <br/>

    <Package/>
    </>
  );
}
