'use client';

import { useEffect } from "react";
import Image from "next/image";
import logo from "../../../Assert/AdminPortal/Logo.png";
import { HiMenuAlt2 } from "react-icons/hi";
import { RxDashboard } from "react-icons/rx";
import { FaUser } from "react-icons/fa6";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoSettingsSharp } from "react-icons/io5";
import { HiUserAdd } from "react-icons/hi";
import { MdOutlinePlaylistAdd } from "react-icons/md";
import { LuReceiptIndianRupee } from "react-icons/lu";
import { BiSolidPurchaseTag } from "react-icons/bi";
import { ImUsers } from "react-icons/im";
export default function SidebarPage() {
  const pathname = usePathname();

  const getActiveTab = () => {
    if (pathname.includes("Religion/cast")) return "cast";
    if (pathname.includes("Relegions&Castdetails")) return "Religion";
    if (pathname.includes("Nakstara")) return "Nakstara";
    if (pathname.includes("UserDetails")) return "UserDetails";
    if (pathname.includes("transactiondetails")) return "Transaction";
    if (pathname.includes("rergisteruser")) return "userdetails";
    if (pathname.includes("packageadd")) return "Addpackage";
    if (pathname.includes("Family")) return "Family";
    if (pathname.includes("Profession")) return "Profession";
    if (pathname.includes("adduserdetails")) return "Adduserdetails";
    if (pathname.includes("Basic")) return "Basic";
    if (pathname.includes("settings")) return "settings";
    if (pathname.includes("Relegions&Castdetails")) return "Relegions details";
    return "Dashboard";
  };

  const activeTab = getActiveTab();
  const isSubmenuActive = ["cast", "Religion", "Nakstara", "Family", "Profession", "Basic"].includes(activeTab);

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

    // Automatically show submenu if any child is active
    if (submenu && isSubmenuActive) {
      submenu.classList.remove("hidden");
    }

    return () => {
      dropdownToggle?.removeEventListener("click", handleDropdown);
      toggleSidebar?.removeEventListener("click", handleSidebarToggle);
    };
  }, [isSubmenuActive]);

  const navItemClasses = (tabName) =>
    `flex items-center w-full px-6 py-3 m-1 rounded-lg transition-all duration-200 ease-in-out ${
      activeTab === tabName
        ? 'bg-orange-500 text-white dark:bg-gray-700'
        : 'hover:bg-orange-300 dark:hover:bg-gray-600 text-orange-900 dark:text-white'
    }`;

  return (
    <div className="flex bg-gray-100 h-full">
      <span
        id="toggleSidebar"
        className="lg:hidden fixed top-5 left-4 z-50 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-xl transition-all duration-300 ease-in-out hover:scale-110 ring-2 ring-white/40 dark:ring-gray-700"
      >
        <HiMenuAlt2 className="text-2xl" />
      </span>

      <div
        id="sidebar"
        className="fixed top-0 left-0 z-40 h-full w-[280px] transform -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out bg-gradient-to-br from-orange-100 to-orange-200 dark:from-gray-800 dark:to-gray-900 text-orange-900 dark:text-white shadow-2xl overflow-y-auto rounded-r-3xl"
      >
        <div className="p-6 flex items-center space-x-3 justify-center border-b border-orange-300 dark:border-gray-700">
          {/* <Image
            src={logo}
            alt="Logo"
            width={150}
            height={140}
            className="border-2 border-orange-400 dark:border-gray-600 shadow-lg"
            priority
          /> */}
        </div>

        <nav className="mt-6 space-y-2 px-4">
          <Link href="/Admin/Dashboard">
            <div className={navItemClasses("Dashboard")}>
              <RxDashboard style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium">Dashboard</span>
            </div>
          </Link>

          <Link href="/Admin/UserDetails">
            <div className={navItemClasses("UserDetails")}>
              <FaUser style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium"> Admin User Details</span>
            </div>
          </Link>

          <Link href="/Admin/settings">
            <div className={navItemClasses("settings")}>
              <IoSettingsSharp style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium" >Settings</span>
            </div>
          </Link>

          <Link href="/Admin/adduserdetails">
            <div className={navItemClasses("Adduserdetails")}>
              <HiUserAdd style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium">Add User</span>
            </div>
          </Link>

          <Link href="/Admin/transactiondetails">
            <div className={navItemClasses("Transaction")}>
              <LuReceiptIndianRupee style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium">User Transaction</span>
            </div>
          </Link>

          <Link href="/Admin/packageadd">
            <div className={navItemClasses("Addpackage")}>
              <BiSolidPurchaseTag style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium">Add Package</span>
            </div>
          </Link>
          
          <Link href="/Admin/rergisteruser">
            <div className={navItemClasses("userdetails")}>
              <ImUsers style={{fontSize:'30px'}} className="mr-3 text-xl" />
              <span className="font-medium">User Details</span>
            </div>
          </Link>


          <div className={navItemClasses("Relegions details")} id="dropdownToggle">
            <MdOutlinePlaylistAdd className="mr-3 text-xl" />
            <span className="font-medium">Add in List</span>
          </div>

          <div id="submenu" className="hidden ml-8 space-y-2">
            <Link href="/Admin/Relegions&Castdetails/Religion">
              <div className={navItemClasses("Religion")}>
                <span className="font-medium">Religion</span>
              </div>
            </Link>

            <Link href="/Admin/Relegions&Castdetails/Religion/cast">
              <div className={navItemClasses("cast")}>
                <span className="font-medium">Cast & Subcast</span>
              </div>
            </Link>

            <Link href="/Admin/Horoscope/Nakstara">
              <div className={navItemClasses("Nakstara")}>
                <span className="font-medium">Nakstara</span>
              </div>
            </Link>

            <Link href="/Admin/Familydetails">
              <div className={navItemClasses("Family")}>
                <span className="font-medium">Family Details</span>
              </div>
            </Link>

            <Link href="/Admin/ProfessionDetails">
              <div className={navItemClasses("Profession")}>
                <span className="font-medium" >Profession Details</span>
              </div>
            </Link>

            <Link href="/Admin/BasicDetails">
              <div className={navItemClasses("Basic")}>
                <span className="font-medium">Basic Details</span>
              </div>
            </Link>
          </div>
        </nav>

        <hr className="my-6 mx-6 border-orange-300 dark:border-gray-700" />

        <button
  onClick={() => {
    localStorage.clear(); // Clears all localStorage data
    // optionally redirect or show a confirmation
    window.location.href = "/Admin"; // redirect to login page (change if needed)
  }}
  className="flex items-center w-[90%] mx-auto px-6 py-3 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-800 transition-all duration-200 ease-in-out shadow-md hover:shadow-lg"
>
  <i className="bi bi-box-arrow-in-right mr-3"></i>
  <span className="font-medium">Logout</span>
</button>

      </div>
    </div>
  );
}
