'use client';

import SidebarPage from "../../Navbardesign/Design";
import SubCastTable from "../../Relegions&Castdetails/Religion/cast/Desion/Subcasttable";
import CastTableDesign from "../../Relegions&Castdetails/Religion/cast/Desion/Table";
import DoshamTable from "./TableDesign/Doshamtable";
import NakkstarTable from "./TableDesign/NakkstraTable";
import RassiAndNakstartMatch from "./TableDesign/Rassi&NakstraMatch";
import StartTable from "./TableDesign/StartTable";
import { useRouter } from 'next/navigation'; 
import { useEffect, useState } from 'react';

export default function Loginpagecomponets() {
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState('Nakshatra'); // Default tab
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem('token');

    if (!user) {
      router.push('/Admin');
    }
  }, [router]);

  if (!isClient) return null;

  return (
    <div className="min-h-screen w-full bg-orange-100 overflow-hidden">
      <SidebarPage activeTab="Dashboard" />

      <div className="flex flex-col h-full lg:ml-[280px] ml-4 sm:ml-9 p-4 sm:p-8 text-white">
   
        <div className="mb-6 flex gap-4">
          {['Nakshatra', 'Rassi', 'Dosham','Nakshatra & Rassi'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-orange-500 border border-orange-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-black">
            {activeTab}
          </h1>

          {activeTab === 'Nakshatra' && <NakkstarTable />}
          {activeTab === 'Rassi' && <StartTable />}
          {activeTab === 'Dosham' && <DoshamTable />}
          {activeTab === 'Nakshatra & Rassi' && <RassiAndNakstartMatch />}
        </div>
      </div>
    </div>
  );
}
