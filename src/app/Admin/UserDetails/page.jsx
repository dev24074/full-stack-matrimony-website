'use client';

import SidebarPage from "../Navbardesign/Design";
import Tabledesign from "./Design/tabledesign";

export default function Loginpagecomponets() {
  return (
    <div className="min-h-screen w-full bg-orange-100 overflow-hidden">
    
      <SidebarPage activeTab="UserDetails" />

      
      <div className="flex h-full">
        <div className="flex-1 p-4 sm:p-8 text-white lg:ml-[280px] ml-4 sm:ml-9">
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: 'black' }}>
            User Details
          </h1>
          <div>

            <Tabledesign />
          </div>
            
          
        </div>
      </div>
    </div>
  );
}
