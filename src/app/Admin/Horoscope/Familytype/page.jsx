'use client';

import SidebarPage from "../../Navbardesign/Design";
import NakkstarTable from "../Nakstara/TableDesign/NakkstraTable";
import StartTable from "../Nakstara/TableDesign/StartTable";

export default function Loginpagecomponets() {
  return (
    <div className="min-h-screen w-full bg-orange-100 overflow-hidden">
    
  <SidebarPage activeTab="Dashboard" />

      
      <div className="flex h-full">
        <div className="flex-1 p-4 sm:p-8 text-white lg:ml-[280px] ml-4 sm:ml-9">
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: 'black' }}>
          Nakstara
          </h1>
          <div>

        <NakkstarTable/>
          </div>
            
          {/* DoshamTable */}
        </div>
        
      </div>
      <div className="flex h-full">
        <div className="flex-1 p-4 sm:p-8 text-white lg:ml-[280px] ml-4 sm:ml-9">
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: 'black' }}>
          Star  
          </h1>
          <div>

        <StartTable/>
          </div>
            
          
        </div>
        
      </div>
    
    </div>
  );
}
