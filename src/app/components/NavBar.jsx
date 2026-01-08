// components/NavBar.js
"use client";
import React from "react";
import { FaSearch, FaBell, FaUser, FaHeart, FaSignOutAlt, FaHome } from "react-icons/fa";

export default function NavBar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-6 text-orange-600 font-medium">
          <a href="/" className="flex items-center space-x-1 hover:text-orange-500 transition">
            <FaHome />
            <span>Home</span>
          </a>
          <a href="/matches" className="flex items-center space-x-1 hover:text-orange-500 transition">
            <FaHeart />
            <span>Matches</span>
          </a>
          <a href="/search" className="flex items-center space-x-1 hover:text-orange-500 transition">
            <FaSearch />
            <span>Search</span>
          </a>
          <a href="/notifications" className="flex items-center space-x-1 hover:text-orange-500 transition">
            <FaBell />
            <span>Notifications</span>
          </a>
          <a href="/services" className="flex items-center space-x-1 hover:text-orange-500 transition">
            <FaUser />
            <span>Services</span>
          </a>
        </div>
        <a href="/logout" className="flex items-center space-x-1 text-red-500 hover:text-red-600 transition">
          <FaSignOutAlt />
          <span>Logout</span>
        </a>
      </div>
    </nav>
  );
}
