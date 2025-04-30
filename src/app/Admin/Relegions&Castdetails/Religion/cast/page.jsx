'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SidebarPage from "@/app/Admin/Navbardesign/Design";
import CastTableDesign from "./Desion/Table";
import SubCastTable from "./Desion/Subcasttable";
import Gothrmadatatable from "./Desion/gothramdatatable";

export default function Loginpagecomponets() {
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState("Cast");
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem("token");

    if (!user) {
      router.push("/Admin");
    }
  }, [router]);

  if (!isClient) return null;

  const renderContent = () => {
    switch (activeTab) {
      case "Cast":
        return (
          <>
            <br></br>
            <CastTableDesign />
          </>
        );
      case "Subcast":
        return (
          <>
            <br></br>

            <SubCastTable />
          </>
        );
      case "Gothram":
        return (
          <>
            <br></br>

            <Gothrmadatatable />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full bg-orange-100 overflow-hidden">
      <SidebarPage activeTab="Dashboard" />

      <div className="flex flex-col h-full lg:ml-[280px] ml-4 sm:ml-9 p-4 sm:p-8 text-white">
        {/* Tab Switcher */}
        <div className="mb-6 flex gap-4">
          {["Cast", "Subcast", "Gothram"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                activeTab === tab
                  ? "bg-orange-500 text-white"
                  : "bg-white text-orange-500 border border-orange-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Render Content Based on Active Tab */}
        <div>{renderContent()}</div>
      </div>
    </div>
  );
}
