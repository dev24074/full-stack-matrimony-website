"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  FaBell, 
  FaHeart, 
  FaEnvelope, 
  FaEye, 
  FaStar, 
  FaGift,
  FaCheckCircle
} from "react-icons/fa";
import Navbar from "../Folder/NavBardesign";

// Simplified Color Palette
const colors = {
  primary: "#7B4019",    // Rich brown
  secondary: "#FF7F32",  // Vibrant orange  
  accent: "#FFAB7A",     // Warm peach
  light: "#FFF2CC",      // Cream beige
  white: "#FFFFFF",
  success: "#10B981",
  gray: "#6B7280"
};

export default function SimpleNotificationPage() {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      router.push("/login");
      return;
    }
  }, [router]);

  if (!isClient) return null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen py-6 px-4" style={{ backgroundColor: colors.light }}>
        <div className="max-w-4xl mx-auto">
          
          {/* Header Section */}
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: colors.secondary }}
                >
                  <FaBell className="text-3xl text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold" style={{ color: colors.primary }}>
                    Notifications
                  </h1>
                  <p className="text-gray-600">
                    Stay updated with your matrimony activities
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Empty State */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="text-center py-20">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: colors.light }}
              >
                <FaBell className="text-4xl" style={{ color: colors.primary }} />
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                No Notifications Yet
              </h3>
              
              <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                You're all caught up! When you receive new matches, messages, or profile views, they'll appear here.
              </p>

              {/* Activity Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="p-6 rounded-xl border-2 border-dashed"
                  style={{ borderColor: colors.accent, backgroundColor: `${colors.light}50` }}
                >
                  <FaHeart className="text-3xl mx-auto mb-3" style={{ color: colors.secondary }} />
                  <h4 className="font-semibold mb-2" style={{ color: colors.primary }}>
                    New Matches
                  </h4>
                  <p className="text-sm text-gray-600">
                    Get notified when compatible profiles are found
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="p-6 rounded-xl border-2 border-dashed"
                  style={{ borderColor: colors.accent, backgroundColor: `${colors.light}50` }}
                >
                  <FaEnvelope className="text-3xl mx-auto mb-3" style={{ color: colors.secondary }} />
                  <h4 className="font-semibold mb-2" style={{ color: colors.primary }}>
                    Messages
                  </h4>
                  <p className="text-sm text-gray-600">
                    Stay updated on new messages and conversations
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="p-6 rounded-xl border-2 border-dashed"
                  style={{ borderColor: colors.accent, backgroundColor: `${colors.light}50` }}
                >
                  <FaEye className="text-3xl mx-auto mb-3" style={{ color: colors.secondary }} />
                  <h4 className="font-semibold mb-2" style={{ color: colors.primary }}>
                    Profile Views
                  </h4>
                  <p className="text-sm text-gray-600">
                    Know when someone views your profile
                  </p>
                </motion.div>
              </div>

              {/* Action Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-10"
              >
                <button
                  onClick={() => router.push("/Matches")}
                  className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}
                >
                  <FaHeart />
                  <span>Find New Matches</span>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <FaCheckCircle className="text-2xl" style={{ color: colors.success }} />
                <h3 className="text-xl font-bold" style={{ color: colors.primary }}>
                  Stay Active
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Complete your profile, upload photos, and actively browse matches to increase your visibility and receive more notifications.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <FaGift className="text-2xl" style={{ color: colors.secondary }} />
                <h3 className="text-xl font-bold" style={{ color: colors.primary }}>
                  Premium Benefits
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Upgrade to premium for priority notifications, enhanced visibility, and unlimited messaging capabilities.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
