"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "../Folder/NavBardesign";
import MatchProfiledetailspage from "./Matchformdesign/matchprofile";
import Image from "next/image";
import { FaSearch, FaStar, FaRegClock, FaUserFriends } from "react-icons/fa";
const colorTheme = {
  richBrown: '#7B4019',
  vibrantOrange: '#FF7F32',
  warmPeach: '#FFAB7A',
  creamBeige: '#FFF2CC',
  white: '#FFFFFF',
  gradientPrimary: 'linear-gradient(135deg, #FF7F32, #FFAB7A)',
};
export default function EnhancedMatchesPage() {
  const [isClient, setIsClient] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("compatibility");
  const [searchQuery, setSearchQuery] = useState("");
  const [matchStreak, setMatchStreak] = useState(7);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const router = useRouter();
  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      router.push("/login");
    } else {
      setTimeout(() => setLoading(false), 1200);
    }
  }, []);
  const filters = [
    { id: "all", label: "All Matches" },
    { id: "new", label: "New Connections" },
    { id: "premium", label: "Premium Members" },
    { id: "recent", label: "Recently Active" },
    { id: "favorites", label: "My Favorites" },
  ];
  const sortOptions = [
    { id: "compatibility", label: "Best Match" },
    { id: "distance", label: "Nearest First" },
    { id: "activity", label: "Recently Active" },
    { id: "new", label: "New Profiles" },
  ];
  const stats = [
  { icon: <FaUserFriends />, value: "12K+", label: "Active Members" },
  { icon: <FaStar />, value: "98%", label: "Compatibility" },
  { icon: <FaRegClock />, value: "24h", label: "Avg. Response" },
  { icon: <FaStar />, value: "96%", label: "Success Rate" }
];

  if (!isClient) return null;

  return (
    <div className="min-h-screen" style={{ background: colorTheme.creamBeige }}>
      {/* Navbar */}
      <div style={{ position: "sticky", top: 0, zIndex: 1000 }}>
        <Navbar />
      </div>

      {/* Hero & Filters with CTA Image */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8"
        >
          <div className="flex-1">
            <h1 className="text-4xl font-bold" style={{ color: colorTheme.richBrown }}>
              Discover Your Perfect Match
            </h1>
            <p className="mt-2 text-lg" style={{ color: colorTheme.richBrown }}>
              Advanced matching with intelligent compatibility scoring
            </p>
            <div className="flex items-center space-x-3 mt-4">
              <div className="px-5 py-2 rounded-full text-sm font-medium shadow"
                style={{ backgroundColor: colorTheme.vibrantOrange, color: colorTheme.white }}>
                🔥 Streak: {matchStreak} days
              </div>
              <button className="px-5 py-2 rounded-full text-sm font-bold shadow transition-all duration-300 hover:scale-105"
                style={{ background: colorTheme.gradientPrimary, color: colorTheme.white }}
                onClick={() => setShowPremiumModal(true)}>
                🔍 Advanced Search
              </button>
            </div>
          </div>

          {/* CTA Image */}
          <div className="hidden md:flex flex-shrink-0 justify-center items-center ml-8 rounded-3xl shadow-lg overflow-hidden border-4 border-orange-300"
            style={{ width: 280, height: 380 }}>
            <Image
              src="/matches/mat1.png"
              alt="Call to Action"
              width={280}
              height={380}
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 rounded-2xl text-center shadow-lg border"
              style={{ backgroundColor: colorTheme.white, borderColor: colorTheme.warmPeach }}>
              <div className="text-4xl font-bold mb-2 flex justify-center items-center gap-2" style={{ color: colorTheme.vibrantOrange }}>
                {stat.icon} {stat.value}
              </div>
              <div className="text-lg font-medium" style={{ color: colorTheme.richBrown }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-8 items-center justify-between">
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                  activeFilter === filter.id ? "scale-105 shadow-lg border-orange-400" : "hover:scale-102 border-transparent"
                }`}
                style={{
                  backgroundColor: activeFilter === filter.id ? colorTheme.vibrantOrange : colorTheme.creamBeige,
                  color: activeFilter === filter.id ? colorTheme.white : colorTheme.richBrown
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="relative max-w-md w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by location, profession, interests..."
              className="w-full px-4 py-3 rounded-full border-2 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 pl-12"
              style={{
                borderColor: colorTheme.warmPeach,
                backgroundColor: colorTheme.white,
                color: colorTheme.richBrown
              }}
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-lg text-orange-400">
              <FaSearch />
            </div>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="font-medium" style={{ color: colorTheme.richBrown }}>Sort by:</span>
          {sortOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSortBy(option.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                sortBy === option.id ? "scale-105 shadow-lg border-orange-400" : "hover:scale-102 border-transparent"
              }`}
              style={{
                backgroundColor: sortBy === option.id ? colorTheme.vibrantOrange : colorTheme.creamBeige,
                color: sortBy === option.id ? colorTheme.white : colorTheme.richBrown
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
        
        {/* Loading Spinner */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-b-4 mx-auto mb-6" style={{ borderColor: colorTheme.vibrantOrange }}></div>
            <p className="text-xl font-semibold" style={{ color: colorTheme.richBrown }}>
              Finding your perfect matches...
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="pb-12"
          >
            {/* Replace this with your actual match profiles grid */}
            <MatchProfiledetailspage />
          </motion.div>
        )}
      </section>

      {/* Premium CTA */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto rounded-3xl p-10 text-center relative overflow-hidden" style={{ background: colorTheme.gradientPrimary }}>
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4 text-white">Unlock Premium Matching Features</h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-6">
              Get advanced filters, priority matching, and personalized compatibility reports to find your perfect match faster.
            </p>
            <button
              className="px-10 py-4 rounded-full font-bold text-white transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: colorTheme.creamBeige, color: colorTheme.richBrown }}
              onClick={() => setShowPremiumModal(true)}
            >
              Upgrade to Premium
            </button>
          </div>
        </div>
      </section>

      {/* Premium Modal (optional) */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-2xl shadow-2xl relative">
            <button
              className="absolute top-4 right-4 text-3xl font-bold transition-colors duration-200"
              style={{ color: colorTheme.richBrown }}
              onClick={() => setShowPremiumModal(false)}
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2" style={{ color: colorTheme.richBrown }}>
                Premium Matching Features
              </h3>
              <p className="mb-6" style={{ color: colorTheme.richBrown }}>
                Unlock advanced tools to find your perfect match
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-4 rounded-xl" style={{ backgroundColor: colorTheme.creamBeige }}>
                <div className="text-xl font-bold mb-2" style={{ color: colorTheme.vibrantOrange }}>🔍 Advanced Filters</div>
                <p style={{ color: colorTheme.richBrown }}>Filter by education, family background, lifestyle, and more</p>
              </div>
              <div className="p-4 rounded-xl" style={{ backgroundColor: colorTheme.creamBeige }}>
                <div className="text-xl font-bold mb-2" style={{ color: colorTheme.vibrantOrange }}>💖 Compatibility Reports</div>
                <p style={{ color: colorTheme.richBrown }}>Detailed personality and compatibility analysis</p>
              </div>
              <div className="p-4 rounded-xl" style={{ backgroundColor: colorTheme.creamBeige }}>
                <div className="text-xl font-bold mb-2" style={{ color: colorTheme.vibrantOrange }}>🚀 Priority Matching</div>
                <p style={{ color: colorTheme.richBrown }}>Get shown to potential matches first</p>
              </div>
              <div className="p-4 rounded-xl" style={{ backgroundColor: colorTheme.creamBeige }}>
                <div className="text-xl font-bold mb-2" style={{ color: colorTheme.vibrantOrange }}>📱 Read Receipts</div>
                <p style={{ color: colorTheme.richBrown }}>See when your messages are viewed</p>
              </div>
            </div>
            <button
              className="w-full py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105"
              style={{ background: colorTheme.gradientPrimary, color: colorTheme.white }}
            >
              Unlock Premium Features
            </button>
          </div>
        </div>
      )}
      </div>
  );
}
