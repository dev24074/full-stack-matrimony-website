'use client';
import { useRouter } from 'next/navigation'; 
import { useEffect, useState } from 'react';
import SidebarPage from "../Navbardesign/Design";
import TableDesign from "../UserDetails/Design/tabledesign";

export default function Loginpagecomponets() {
  const [isClient, setIsClient] = useState(false);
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
    
      <SidebarPage activeTab="Relegions details" />

      
      <div className="flex h-full">
        <div className="flex-1 p-4 sm:p-8 text-white lg:ml-[280px] ml-4 sm:ml-9">
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: 'black' }}>
            User asas
          </h1>
          <div>

            <TableDesign />
          </div>
            
          
        </div>
      </div>
    </div>
  );
}
