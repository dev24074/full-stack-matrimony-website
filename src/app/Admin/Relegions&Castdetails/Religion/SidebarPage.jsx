'use client';

import SidebarPage from "../../Navbardesign/Design";
import Link from 'next/link';
import { IoSettingsSharp } from 'react-icons/io5';

export default function Loginpagecomponets() {
  return (
    <div className="min-h-screen w-full bg-orange-100 overflow-hidden">
    
      <SidebarPage activeTab="Religions & Cast Details" />

      
      <div className="flex h-full">
        <div className="flex-1 p-4 sm:p-8 text-white lg:ml-[280px] ml-4 sm:ml-9">
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: 'black' }}>
           Religion Deatils
          </h1>
          <div>
            <Link href="/Admin/Relegions&Castdetails">
              <div className={navItemClasses("Religions & Cast Details")} id="dropdownToggle">
                <IoSettingsSharp className="mr-3 text-xl" />
                <span className="font-medium">Religion Details</span>
              </div>
            </Link>
          </div>
            
          
        </div>
      </div>
    </div>
  );
}