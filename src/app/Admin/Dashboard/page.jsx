'use client';

import { useRouter } from 'next/navigation'; 
import { useEffect, useState } from 'react';
import SidebarPage from '../Navbardesign/Design';

export default function LoginPageComponents() {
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
    <div className="min-h-screen w-full bg-orange-100">
      <SidebarPage activeTab="Dashboard" />
      <div className="flex h-full">
        <div className="flex-1 p-8 text-white lg:ml-[280px] ml-9">
          <h1 className="text-3xl font-bold text-black">
            Dashboard
          </h1>
        </div>
      </div>
    </div>
  );
}
