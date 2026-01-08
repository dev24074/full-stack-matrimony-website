"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaEnvelope, 
  FaSearch, 
  FaEye, 
  FaReply, 
  FaTimes,
  FaCheck,
  FaHeart,
  FaUser,
  FaPhone,
  FaVideo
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

export default function SimpleMailboxPage() {
  const [isClient, setIsClient] = useState(false);
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newReply, setNewReply] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const router = useRouter();

  // Simplified message categories
  const categories = [
    { id: "all", label: "All", icon: FaEnvelope, count: 0 },
    { id: "unread", label: "Unread", icon: FaEnvelope, count: 0 },
    { id: "replied", label: "Replied", icon: FaReply, count: 0 },
    { id: "favorites", label: "Favorites", icon: FaHeart, count: 0 }
  ];

  // Sample messages data
  const sampleMessages = [
    {
      id: 1,
      sender: "Priya Sharma",
      subject: "Interest in your profile",
      message: "Hi! I found your profile very interesting and would like to connect with you. Looking forward to hearing from you.",
      time: "2 hours ago",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isRead: false,
      avatar: "/api/placeholder/50/50",
      profile: {
        name: "Priya Sharma",
        age: 26,
        location: "Mumbai, Maharashtra",
        profession: "Software Engineer",
        compatibility: 92
      },
      replies: []
    },
    {
      id: 2,
      sender: "Rahul Patel",
      subject: "Thank you for your interest",
      message: "Thank you for showing interest in my profile. I would love to know more about you and your family background.",
      time: "1 day ago",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isRead: true,
      avatar: "/api/placeholder/50/50",
      profile: {
        name: "Rahul Patel",
        age: 29,
        location: "Pune, Maharashtra",
        profession: "Marketing Manager",
        compatibility: 88
      },
      replies: [
        {
          from: "You",
          message: "Thank you for your message. I'd be happy to share more about myself.",
          time: "1 day ago"
        }
      ]
    },
    {
      id: 3,
      sender: "Anjali Reddy",
      subject: "Let's connect",
      message: "Hello! Your profile caught my attention. I believe we might be a good match. Would you like to take this conversation forward?",
      time: "3 days ago",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      isRead: true,
      avatar: "/api/placeholder/50/50",
      profile: {
        name: "Anjali Reddy",
        age: 24,
        location: "Hyderabad, Telangana",
        profession: "Doctor",
        compatibility: 95
      },
      replies: []
    }
  ];

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      router.push("/login");
      return;
    }
    
    // Load messages
    setMessages(sampleMessages);
    setFilteredMessages(sampleMessages);
    updateCategoryCounts(sampleMessages);
  }, [router]);

  useEffect(() => {
    filterMessages();
  }, [messages, searchQuery, selectedCategory]);

  const updateCategoryCounts = (messagesList) => {
    categories.forEach(category => {
      if (category.id === "all") {
        category.count = messagesList.length;
      } else if (category.id === "unread") {
        category.count = messagesList.filter(m => !m.isRead).length;
      } else if (category.id === "replied") {
        category.count = messagesList.filter(m => m.replies.length > 0).length;
      } else if (category.id === "favorites") {
        category.count = 0; // Placeholder for favorites functionality
      }
    });
  };

  const filterMessages = () => {
    let filtered = [...messages];
    
    if (searchQuery) {
      filtered = filtered.filter(message =>
        message.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
        message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        message.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCategory !== "all") {
      if (selectedCategory === "unread") {
        filtered = filtered.filter(message => !message.isRead);
      } else if (selectedCategory === "replied") {
        filtered = filtered.filter(message => message.replies.length > 0);
      }
    }
    
    // Sort by newest first
    filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    setFilteredMessages(filtered);
  };

  const markAsRead = (messageId) => {
    const updatedMessages = messages.map(message =>
      message.id === messageId
        ? { ...message, isRead: true }
        : message
    );
    setMessages(updatedMessages);
    updateCategoryCounts(updatedMessages);
    showToastMessage("Message marked as read");
  };

  const sendReply = () => {
    if (!newReply.trim() || !selectedMessage) return;
    
    const reply = {
      from: "You",
      message: newReply,
      time: "now"
    };
    
    const updatedMessages = messages.map(message =>
      message.id === selectedMessage.id
        ? { ...message, replies: [...message.replies, reply] }
        : message
    );
    
    setMessages(updatedMessages);
    setSelectedMessage({
      ...selectedMessage,
      replies: [...selectedMessage.replies, reply]
    });
    setNewReply("");
    showToastMessage("Reply sent successfully");
  };

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleMessageClick = (message) => {
    if (!message.isRead) {
      markAsRead(message.id);
    }
    setSelectedMessage(message);
    setShowModal(true);
  };

  // Toast Component
  const Toast = () => (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-6 right-6 z-50 px-6 py-3 rounded-lg shadow-lg"
          style={{ backgroundColor: colors.success, color: colors.white }}
        >
          <div className="flex items-center space-x-2">
            <FaCheck />
            <span>{toastMessage}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Message Detail Modal
  const MessageModal = () => (
    <AnimatePresence>
      {showModal && selectedMessage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div 
              className="p-6 text-white rounded-t-2xl"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-4">
                  <img 
                    src={selectedMessage.avatar} 
                    alt="Avatar" 
                    className="w-16 h-16 rounded-full border-3 border-white"
                  />
                  <div>
                    <h3 className="text-2xl font-bold">{selectedMessage.sender}</h3>
                    <p className="text-white/80">{selectedMessage.profile.profession}</p>
                    <p className="text-white/70 text-sm">{selectedMessage.profile.location}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-white/80 hover:text-white p-2"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              {/* Compatibility Score */}
              <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: colors.light }}>
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ color: colors.primary }}>
                    Compatibility Score
                  </span>
                  <span className="text-3xl font-bold" style={{ color: colors.secondary }}>
                    {selectedMessage.profile.compatibility}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full mt-2" style={{ backgroundColor: colors.white }}>
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${selectedMessage.profile.compatibility}%`,
                      backgroundColor: colors.secondary
                    }}
                  ></div>
                </div>
              </div>

              {/* Original Message */}
              <div className="mb-6">
                <h4 className="font-bold mb-3" style={{ color: colors.primary }}>
                  Original Message
                </h4>
                <div className="p-4 rounded-lg" style={{ backgroundColor: colors.light }}>
                  <p className="leading-relaxed" style={{ color: colors.primary }}>
                    {selectedMessage.message}
                  </p>
                  <p className="text-sm mt-2 opacity-75" style={{ color: colors.primary }}>
                    Sent {selectedMessage.time}
                  </p>
                </div>
              </div>

              {/* Conversation Thread */}
              {selectedMessage.replies.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-bold mb-3" style={{ color: colors.primary }}>
                    Conversation
                  </h4>
                  <div className="space-y-3">
                    {selectedMessage.replies.map((reply, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg ${
                          reply.from === "You" ? "ml-8" : "mr-8"
                        }`}
                        style={{
                          backgroundColor: reply.from === "You" ? colors.accent : colors.light
                        }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium" style={{ color: colors.primary }}>
                            {reply.from}
                          </span>
                          <span className="text-xs opacity-75" style={{ color: colors.primary }}>
                            {reply.time}
                          </span>
                        </div>
                        <p style={{ color: colors.primary }}>{reply.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reply Section */}
              <div className="space-y-4">
                <h4 className="font-bold" style={{ color: colors.primary }}>
                  Send Reply
                </h4>
                <textarea
                  rows={4}
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  placeholder="Type your reply here..."
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2"
                  style={{ 
                    borderColor: colors.accent,
                    backgroundColor: colors.light,
                    color: colors.primary
                  }}
                />
                
                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={sendReply}
                    disabled={!newReply.trim()}
                    className="flex-1 py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: colors.secondary }}
                  >
                    <FaReply className="inline mr-2" />
                    Send Reply
                  </button>
                  
                  <button
                    className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: colors.light, 
                      color: colors.primary 
                    }}
                  >
                    <FaPhone className="inline mr-2" />
                    Call
                  </button>
                  
                  <button
                    className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: colors.accent, 
                      color: colors.white 
                    }}
                  >
                    <FaVideo className="inline mr-2" />
                    Video
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!isClient) return null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen py-6 px-4" style={{ backgroundColor: colors.light }}>
        <div className="max-w-6xl mx-auto">
          
          {/* Header Section */}
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: colors.secondary }}
                >
                  <FaEnvelope className="text-3xl text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold" style={{ color: colors.primary }}>
                    Mailbox
                  </h1>
                  <p className="text-gray-600">
                    Connect with potential matches through meaningful conversations
                  </p>
                </div>
              </div>
              
              {/* Search */}
              <div className="relative w-full lg:w-96">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2"
                  style={{ backgroundColor: colors.white, focusRingColor: colors.secondary }}
                />
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
            <div className="flex flex-wrap gap-3">
              {categories.map(category => {
                const IconComponent = category.icon;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                      selectedCategory === category.id ? 'text-white transform scale-105' : 'text-gray-600 hover:scale-102'
                    }`}
                    style={{
                      backgroundColor: selectedCategory === category.id ? colors.secondary : colors.light
                    }}
                  >
                    <IconComponent />
                    <span>{category.label}</span>
                    {category.count > 0 && (
                      <span 
                        className="text-xs px-2 py-1 rounded-full font-bold"
                        style={{
                          backgroundColor: selectedCategory === category.id ? colors.white : colors.secondary,
                          color: selectedCategory === category.id ? colors.secondary : colors.white
                        }}
                      >
                        {category.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Messages List */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {filteredMessages.length === 0 ? (
              <div className="text-center py-16">
                <FaEnvelope className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-600 mb-2">
                  No messages found
                </h3>
                <p className="text-gray-500">
                  {searchQuery || selectedCategory !== "all" 
                    ? "Try adjusting your search or filters"
                    : "Start connecting with potential matches to see messages here"}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {filteredMessages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 cursor-pointer transition-all duration-300 hover:bg-gray-50 ${
                      !message.isRead ? 'bg-blue-50 border-l-4' : ''
                    }`}
                    style={{
                      borderLeftColor: !message.isRead ? colors.secondary : 'transparent'
                    }}
                    onClick={() => handleMessageClick(message)}
                  >
                    <div className="flex items-start space-x-4">
                      {/* Avatar */}
                      <div className="flex-shrink-0 relative">
                        <img 
                          src={message.avatar} 
                          alt="Avatar" 
                          className="w-14 h-14 rounded-full border-2"
                          style={{ borderColor: !message.isRead ? colors.secondary : colors.accent }}
                        />
                        {!message.isRead && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></div>
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className={`text-lg font-semibold ${
                              !message.isRead ? 'text-gray-900' : 'text-gray-700'
                            }`}>
                              {message.sender}
                              {!message.isRead && (
                                <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
                              )}
                            </h3>
                            
                            <p className="text-sm font-medium text-gray-600 mt-1">
                              {message.subject}
                            </p>
                            
                            <p className="text-gray-600 mt-2 leading-relaxed line-clamp-2">
                              {message.message}
                            </p>
                            
                            <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                              <span>{message.time}</span>
                              <span>📍 {message.profile.location}</span>
                              <span className="font-bold" style={{ color: colors.secondary }}>
                                {message.profile.compatibility}% match
                              </span>
                              {message.replies.length > 0 && (
                                <span className="flex items-center space-x-1">
                                  <FaReply />
                                  <span>{message.replies.length} repl{message.replies.length === 1 ? 'y' : 'ies'}</span>
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {/* Action Button */}
                          <div className="ml-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!message.isRead) markAsRead(message.id);
                              }}
                              className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                              title={message.isRead ? "Mark as unread" : "Mark as read"}
                            >
                              <FaEye style={{ color: !message.isRead ? colors.secondary : colors.gray }} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <FaUser className="text-2xl" style={{ color: colors.secondary }} />
                <h3 className="text-xl font-bold" style={{ color: colors.primary }}>
                  Find New Matches
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Discover compatible profiles and start meaningful conversations with potential life partners.
              </p>
              <button
                onClick={() => router.push("/Matches")}
                className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: colors.secondary }}
              >
                Browse Matches
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <FaHeart className="text-2xl" style={{ color: colors.secondary }} />
                <h3 className="text-xl font-bold" style={{ color: colors.primary }}>
                  Premium Features
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Upgrade to premium for unlimited messaging, video calls, and priority support.
              </p>
              <button
                className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: colors.primary }}
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </main>

      <Toast />
      <MessageModal />
    </>
  );
}
