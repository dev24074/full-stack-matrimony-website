"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode"; // ✅ Corrected import
import Navbar from "./Folder/NavBardesign";

export default function Home() {
  const router = useRouter();
  const [registerNumber, setRegisterNumber] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        if (!token) return;

        const decodedToken = jwtDecode(token); 
        const storedId = decodedToken?.userId;

        if (!storedId) return;

        const response = await fetch(`/api/auth/registerapi/?id=${storedId}`);
        const data = await response.json();

        if (response.ok && data?.Rigsternumber) {
          setRegisterNumber(data.Rigsternumber);
          setGender(data.Gender);
        }
      } catch (error) {
        console.error("Error fetching register number:", error);
      }
    };

    fetchRegisterNumber();
  }, []);

  return (
    <>
      <Navbar />
      <div>
        {registerNumber && <p>Register Number: {registerNumber}</p>}
        {gender && <p>Gender: {gender}</p>}
      </div>
    </>
  );
}
