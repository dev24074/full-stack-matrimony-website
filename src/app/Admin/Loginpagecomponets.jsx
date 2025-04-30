'use client';

import { useEffect } from "react";
import Image from "next/image";
import logo from "../../../Assert/Logo.png";
import { HiMenuAlt2 } from "react-icons/hi";
import { RxDashboard } from "react-icons/rx";
import { FaUser } from "react-icons/fa6";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoSettingsSharp } from "react-icons/io5";
import { LiaStarOfDavidSolid } from "react-icons/lia";

export default function SidebarPage() {
  const pathname = usePathname();

  const getActiveTab = () => {
    if (pathname.includes("UserDetails")) return "UserDetails";
    if (pathname.includes("settings")) return "settings";
    if (pathname.includes("Relegions details")) return "Relegions details";
    if (pathname.includes("Religions & Cast Details")) return "Religions & Cast Details";
    return "Dashboard"; 
  };

  const activeTab = getActiveTab();

  useEffect(() => {
    const dropdownToggle = document.getElementById("dropdownToggle");
    const submenu = document.getElementById("submenu");
    const toggleSidebar = document.getElementById("toggleSidebar");
    const sidebar = document.getElementById("sidebar");

    const handleDropdown = () => {
      submenu?.classList.toggle("hidden");
    };

    const handleSidebarToggle = () => {
      sidebar?.classList.toggle("-translate-x-full");
    };

    dropdownToggle?.addEventListener("click", handleDropdown);
    toggleSidebar?.addEventListener("click", handleSidebarToggle);

    return () => {
      dropdownToggle?.removeEventListener("click", handleDropdown);
      toggleSidebar?.removeEventListener("click", handleSidebarToggle);
    };
  }, []);

  const navItemClasses = (tabName) =>
    `flex items-center w-full px-6 py-3 m-1 rounded-xl transition-all duration-200 ease-in-out shadow-md ${
      activeTab === tabName
        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg'
        : 'bg-orange-100 hover:bg-orange-200 dark:hover:bg-gray-700 text-orange-800 dark:text-white'
    }`;

  const submenuItemClasses = (tabName) =>
    `flex items-center w-full px-6 py-2 ml-4 rounded-lg transition-all duration-200 ease-in-out ${
      activeTab === tabName
        ? 'bg-orange-300 text-white shadow'
        : 'bg-orange-50 hover:bg-orange-200 text-orange-700 dark:hover:bg-gray-700 dark:text-white'
    }`;

  return (
    <div className="flex bg-gray-100 h-full">
      <span
        id="toggleSidebar"
        className="lg:hidden fixed top-5 left-4 z-50 text-white bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-600 hover:to-orange-800 p-2 rounded-full shadow-lg cursor-pointer transition"
      >
        <HiMenuAlt2 className="text-2xl" />
      </span>

      <div
        id="sidebar"
        className="fixed top-0 left-0 z-40 h-full w-[280px] transform -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out bg-gradient-to-br from-[#fff2e6] to-[#ffd8b5] dark:from-gray-800 dark:to-gray-900 text-orange-900 dark:text-white shadow-2xl overflow-y-auto rounded-r-3xl"
      >
        <div className="p-6 flex items-center justify-center border-b border-orange-300 dark:border-gray-700">
          <Image
            src={logo || "/fallback-image.png"}
            alt="Logo"
            width={150}
            height={140}
            className="border-2 border-orange-400 dark:border-gray-600 shadow-lg"
            priority
          />
        </div>

        <nav className="mt-6 space-y-2 px-4">
          <Link href="/Admin/Dashboard">
            <div className={`${navItemClasses("Dashboard")} relative group`}>
              <RxDashboard className="mr-3 text-xl" />
              <span className="font-medium">Dashboard</span>
              <span className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 px-2 py-1 text-sm text-white bg-gray-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                Go to Dashboard
              </span>
            </div>
          </Link>

          <Link href="/Admin/UserDetails">
            <div className={navItemClasses("UserDetails")}>
              <FaUser className="mr-3 text-xl" />
              <span className="font-medium">User Details</span>
            </div>
          </Link>

          <Link href="/Admin/settings">
            <div className={navItemClasses("settings")}>
              <IoSettingsSharp className="mr-3 text-xl" />
              <span className="font-medium">Settings</span>
            </div>
          </Link>

          <div id="dropdownToggle" className={navItemClasses("Relegions details") + " cursor-pointer"}>
            <IoSettingsSharp className="mr-3 text-xl" />
            <span className="font-medium">Religion Details</span>
          </div>

          <div id="submenu" className="hidden ml-8 space-y-2">
            <Link href="/Admin/Relegions&Castdetails/Religion">
              <div className={submenuItemClasses("Hindu")}>
                <LiaStarOfDavidSolid className="mr-3 text-xl" />
                <span className="font-medium">Religion</span>
              </div>
            </Link>
            <Link href="/Admin/Relegions/Christian">
              <div className={submenuItemClasses("Christian")}>
                <span className="font-medium">Cast & Subcast</span>
              </div>
            </Link>
          </div>
        </nav>

        <hr className="my-6 mx-6 border-orange-300 dark:border-gray-700" />

        {/* Logout Button */}
        <button className="flex items-center w-[90%] mx-auto px-6 py-3 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-800 transition-all duration-200 ease-in-out shadow-md hover:shadow-lg">
          <i className="bi bi-box-arrow-in-right mr-3"></i>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
