"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../Folder/NavBardesign";
import MatchProfile from "./pagedesign.jsx/formdesign";

export default function LoginPageComponents() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      router.replace("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) return null; // Or return a loading spinner/message

  return (
    <>
      <div style={{ position: "sticky", top: 0, zIndex: 1000 }}>
        <Navbar />
      </div>
      <MatchProfile />
    </>
  );
}
