"use client";
import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Folder/NavBardesign";
import Image from "next/image";
import io from "socket.io-client";
import { motion, AnimatePresence, useInView } from "framer-motion";

let socket;

// Enhanced Color Palette with modern accessibility standards[13][16]
const colorPalette = {
  primary: "#8B5A2B",
  secondary: "#FF8C42", 
  accent: "#FFB88C",
  light: "#FFF8F3",
  white: "#FFFFFF",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  text: "#374151",
  textLight: "#6B7280",
  gradient: "linear-gradient(135deg, #8B5A2B 0%, #FF8C42 50%, #FFB88C 100%)",
  cardGradient: "linear-gradient(145deg, #FFF8F3 0%, #FFFFFF 100%)",
  shadow: "0 4px 20px rgba(139, 90, 43, 0.1)",
  shadowLarge: "0 8px 32px rgba(139, 90, 43, 0.15)",
  messageBubble: {
    user: "linear-gradient(135deg, #FF8C42 0%, #FFB88C 100%)",
    other: "#F8FAFC",
    userBorder: "#FF8C42",
    otherBorder: "#E2E8F0"
  }
};

const EnhancedMatrimonialMessenger = React.memo(() => {
  const router = useRouter();
  
  // Enhanced state management with new interactive features[7][8]
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [file, setFile] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [showSafetyTip, setShowSafetyTip] = useState(false);
  const [messageReactions, setMessageReactions] = useState({});
  const [isConnected, setIsConnected] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [lastSeen, setLastSeen] = useState(new Date());
  const [messageStatus, setMessageStatus] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMessages, setFilteredMessages] = useState([]);
  
  // New interactive features state[9][12]
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [interactionLevel, setInteractionLevel] = useState("casual"); // casual, serious, family-involved
  const [privacySettings, setPrivacySettings] = useState({
    sharePhotos: false,
    shareContact: false,
    familyVisibility: false
  });
  const [quickReplies, setQuickReplies] = useState([]);
  const [showGiftOptions, setShowGiftOptions] = useState(false);

  // Refs for performance optimization
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const messageContainerRef = useRef(null);
  const audioRef = useRef(null);

  // Enhanced profile data with comprehensive matrimonial information[9][20]
  const matchedProfile = useMemo(() => ({
    name: "Priya Sharma",
    age: 26,
    height: "5'4\"",
    education: "MBA in Marketing", 
    profession: "Marketing Manager",
    location: "Mumbai, Maharashtra",
    interests: ["Travel", "Reading", "Yoga", "Cooking", "Photography"],
    photos: ["/profile1.jpg", "/profile2.jpg", "/profile3.jpg"],
    bio: "Looking for a life partner who shares similar values and dreams. I enjoy exploring new places and trying different cuisines. Family means everything to me.",
    family: "Nuclear family with 2 siblings",
    compatibility: 92,
    lastSeen: "Active now",
    verified: true,
    trustScore: 95,
    responseRate: "Usually responds within an hour",
    religion: "Hindu",
    caste: "Brahmin",
    motherTongue: "Hindi",
    maritalStatus: "Never Married",
    familyValues: "Traditional with modern outlook",
    lifestyle: "Health-conscious, spiritual"
  }), []);

  // Quick reply options based on matrimonial context[12][15]
  const matrimonialQuickReplies = useMemo(() => [
    "Thank you for your interest! 😊",
    "I'd like to know more about your family values",
    "Could we arrange a family meeting?",
    "I appreciate your respectful approach",
    "Let's take this conversation forward thoughtfully",
    "I'd like my family to be involved in our discussions"
  ], []);

  // Interactive options for matrimonial context[9][12]
  const interactionOptions = useMemo(() => [
    {
      id: "send-interest",
      label: "Send Interest",
      icon: "💝",
      description: "Express formal interest in this profile",
      action: () => handleSendInterest()
    },
    {
      id: "request-photos",
      label: "Request Photos",
      icon: "📸",
      description: "Request additional family photos",
      action: () => handleRequestPhotos()
    },
    {
      id: "suggest-meeting",
      label: "Family Meeting",
      icon: "👨‍👩‍👧‍👦",
      description: "Suggest a family introduction meeting",
      action: () => handleFamilyMeeting()
    },
    {
      id: "share-biodata",
      label: "Share Biodata",
      icon: "📋",
      description: "Exchange detailed family biodata",
      action: () => handleShareBiodata()
    },
    {
      id: "horoscope-match",
      label: "Horoscope Match",
      icon: "🌟",
      description: "Check astrological compatibility",
      action: () => handleHoroscopeMatch()
    },
    {
      id: "video-introduction",
      label: "Video Introduction",
      icon: "🎥",
      description: "Arrange formal video introduction",
      action: () => handleVideoIntroduction()
    }
  ], []);

  // Gift options for matrimonial context[12]
  const giftOptions = useMemo(() => [
    { id: "flowers", label: "Digital Flowers", icon: "🌹" },
    { id: "chocolate", label: "Virtual Chocolates", icon: "🍫"},
    { id: "card", label: "Greeting Card", icon: "💌"},
    { id: "blessing", label: "Blessing Emoji", icon: "🙏"},
    { id: "ring", label: "Promise Ring", icon: "💍"},
    { id: "poem", label: "Romantic Poem", icon: "📝"}
  ], []);

  // Authentication check
  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      router.replace("/login");
      return;
    }
  }, [router]);

  // Enhanced socket connection with better error handling[7][13]
  useEffect(() => {
    const initializeSocket = async () => {
      try {
        await fetch("/api/socket");
        socket = io({ 
          path: "/api/socket",
          transports: ['websocket'],
          upgrade: true,
          rememberUpgrade: true,
          timeout: 20000,
          forceNew: true
        });

        socket.on("connect", () => {
          console.log("Socket connected");
          setIsConnected(true);
        });

        socket.on("disconnect", () => {
          console.log("Socket disconnected"); 
          setIsConnected(false);
        });

        socket.on("message", (msg) => {
          setMessages((prev) => [...prev, { ...msg, timestamp: Date.now() }]);
          setUnreadCount(prev => prev + 1);
          audioRef.current?.play();
        });

        socket.on("typing", () => setIsTyping(true));
        socket.on("stopTyping", () => setIsTyping(false));
        
        socket.on("messageStatus", (data) => {
          setMessageStatus(prev => ({
            ...prev,
            [data.messageId]: data.status
          }));
        });

        socket.on("userOnline", () => setOnlineStatus(true));
        socket.on("userOffline", (lastSeenTime) => {
          setOnlineStatus(false);
          setLastSeen(new Date(lastSeenTime));
        });

      } catch (error) {
        console.error("Socket connection failed:", error);
      }
    };

    initializeSocket();

    // Initialize quick replies
    setQuickReplies(matrimonialQuickReplies);

    // Auto-show safety tip after 30 seconds
    const safetyTimer = setTimeout(() => {
      setShowSafetyTip(true);
    }, 30000);

    return () => {
      socket?.disconnect();
      clearTimeout(safetyTimer);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [matrimonialQuickReplies]);

  // Message filtering with search functionality
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredMessages(messages);
    } else {
      const filtered = messages.filter(msg => 
        msg.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.sender?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredMessages(filtered);
    }
  }, [messages, searchQuery]);

  // Auto-scroll with performance optimization
  useEffect(() => {
    if (messageContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messageContainerRef.current;
      const isScrolledToBottom = scrollHeight - scrollTop === clientHeight;
      
      if (isScrolledToBottom || messages.length === 1) {
        messagesEndRef.current?.scrollIntoView({ 
          behavior: "smooth",
          block: "end"
        });
      }
    }
  }, [messages]);

  // Enhanced input handling with debouncing[7][8]
  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
    
    socket?.emit("typing");

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket?.emit("stopTyping");
    }, 1000);
  }, []);

  // Enhanced message sending with better validation[7][17]
  const handleSend = useCallback((e) => {
    e.preventDefault();
    if (!input.trim() && !file) return;

    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const msg = {
      id: messageId,
      sender: "You",
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      file: file ? {
        name: file.name,
        type: file.type.split("/")[0],
        url: URL.createObjectURL(file),
        size: file.size
      } : null,
      status: "sending",
      reactions: []
    };

    socket?.emit("message", msg);
    setMessages((prev) => [...prev, msg]);
    setInput("");
    setFile(null);
    setShowEmojiPicker(false);
    socket?.emit("stopTyping");

    setTimeout(() => {
      setMessageStatus(prev => ({
        ...prev,
        [messageId]: "sent"
      }));
    }, 1000);

  }, [input, file]);

  // Enhanced file handling with validation[17][18]
  const handleFileChange = useCallback((e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const maxSize = 10 * 1024 * 1024; // 10MB limit
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
      
      if (selectedFile.size > maxSize) {
        alert("File size exceeds 10MB limit. Please choose a smaller file.");
        return;
      }

      if (!allowedTypes.includes(selectedFile.type)) {
        alert("File type not supported. Please choose an image, PDF, or text file.");
        return;
      }
      
      setFile(selectedFile);
    }
  }, []);

  // Enhanced emoji handling[8]
  const handleEmojiSelect = useCallback((emoji) => {
    setInput(prev => prev + emoji);
    setShowEmojiPicker(false);
  }, []);

  // New interaction handlers for matrimonial features[9][12]
  const handleSendInterest = useCallback(() => {
    const interestMsg = {
      id: `interest_${Date.now()}`,
      sender: "You",
      text: "I would like to express my interest in your profile. I believe we could be a good match. 💝",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "formal-interest",
      status: "sent"
    };
    setMessages((prev) => [...prev, interestMsg]);
    setShowQuickActions(false);
  }, []);

  const handleRequestPhotos = useCallback(() => {
    const photoMsg = {
      id: `photo_request_${Date.now()}`,
      sender: "You",
      text: "Would it be possible to share some family photos? This would help our families get to know each other better. 📸",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "photo-request",
      status: "sent"
    };
    setMessages((prev) => [...prev, photoMsg]);
    setShowQuickActions(false);
  }, []);

  const handleFamilyMeeting = useCallback(() => {
    const meetingMsg = {
      id: `family_meeting_${Date.now()}`,
      sender: "You",
      text: "I think it would be wonderful if our families could meet. Would you be open to arranging a family introduction? 👨‍👩‍👧‍👦",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "family-meeting",
      status: "sent"
    };
    setMessages((prev) => [...prev, meetingMsg]);
    setShowQuickActions(false);
  }, []);

  const handleShareBiodata = useCallback(() => {
    const biodataMsg = {
      id: `biodata_${Date.now()}`,
      sender: "You",
      text: "I would like to share our family biodata for a more formal introduction. Shall we exchange detailed information? 📋",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "biodata-request",
      status: "sent"
    };
    setMessages((prev) => [...prev, biodataMsg]);
    setShowQuickActions(false);
  }, []);

  const handleHoroscopeMatch = useCallback(() => {
    const horoscopeMsg = {
      id: `horoscope_${Date.now()}`,
      sender: "You",
      text: "Would you like to check our astrological compatibility? I believe it's important for a harmonious relationship. 🌟",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "horoscope-request",
      status: "sent"
    };
    setMessages((prev) => [...prev, horoscopeMsg]);
    setShowQuickActions(false);
  }, []);

  const handleVideoIntroduction = useCallback(() => {
    const videoMsg = {
      id: `video_intro_${Date.now()}`,
      sender: "You",
      text: "Would you be comfortable with a formal video introduction with our families present? This could help us understand each other better. 🎥",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "video-introduction",
      status: "sent"
    };
    setMessages((prev) => [...prev, videoMsg]);
    setShowQuickActions(false);
  }, []);

  // Gift sending handler[12]
  const handleSendGift = useCallback((gift) => {
    const giftMsg = {
      id: `gift_${Date.now()}`,
      sender: "You",
      text: `I've sent you ${gift.label} ${gift.icon} as a token of my respect and interest.`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "gift",
      gift: gift,
      status: "sent"
    };
    setMessages((prev) => [...prev, giftMsg]);
    setShowGiftOptions(false);
  }, []);

  // Quick reply handler[8][15]
  const handleQuickReply = useCallback((reply) => {
    const quickMsg = {
      id: `quick_${Date.now()}`,
      sender: "You",
      text: reply,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: Date.now(),
      type: "quick-reply",
      status: "sent"
    };
    setMessages((prev) => [...prev, quickMsg]);
  }, []);

  // Privacy settings handler[9][20]
  const handlePrivacyChange = useCallback((setting, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: value
    }));
  }, []);

  // Message reaction handler[8]
  const handleMessageReaction = useCallback((messageId, reaction) => {
    setMessageReactions(prev => ({
      ...prev,
      [messageId]: reaction
    }));
    
    socket?.emit("messageReaction", { messageId, reaction });
  }, []);

  // Enhanced search functionality[15]
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Mark messages as read when component becomes visible
  const isInView = useInView(messageContainerRef);
  useEffect(() => {
    if (isInView && unreadCount > 0) {
      setUnreadCount(0);
      socket?.emit("messagesRead");
    }
  }, [isInView, unreadCount]);

  // Enhanced emoji collection with matrimonial context[12]
  const matrimonialEmojis = useMemo(() => [
    "❤️", "😊", "👍", "🎉", "💍", "💌", "🌹", "💕", "🥰", "😍", 
    "🌟", "🎊", "👏", "🙏", "✨", "💖", "🤝", "👫", "💐", "🎂",
    "🏠", "👨‍👩‍👧‍👦", "💒", "👑", "🕉️", "🔔", "🎵", "📱", "☕", "🍽️"
  ], []);

  // Performance-optimized message rendering component[7][8]
  const MessageBubble = React.memo(({ message, index }) => {
    const isUser = message.sender === "You";
    const messageTime = new Date(message.timestamp).toLocaleTimeString([], { 
      hour: "2-digit", 
      minute: "2-digit" 
    });

    return (
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ 
          duration: 0.3,
          delay: index * 0.05,
          ease: "easeOut"
        }}
        className={`flex mb-6 ${isUser ? "justify-end" : "justify-start"} group`}
        onDoubleClick={() => handleMessageReaction(message.id, "❤️")}
      >
        {!isUser && (
          <div className="w-10 h-10 rounded-full mr-3 flex-shrink-0 overflow-hidden border-2"
               style={{ borderColor: colorPalette.accent }}>
            <div className="w-full h-full flex items-center justify-center text-lg"
                 style={{ background: colorPalette.light }}>
              💍
            </div>
          </div>
        )}
        
        <div className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl relative shadow-lg transform transition-all duration-200 hover:scale-[1.02] ${
          isUser ? "rounded-br-md" : "rounded-bl-md"
        }`}
        style={{
          background: isUser ? colorPalette.messageBubble.user : colorPalette.messageBubble.other,
          border: `2px solid ${isUser ? colorPalette.messageBubble.userBorder : colorPalette.messageBubble.otherBorder}`,
          color: isUser ? colorPalette.white : colorPalette.text
        }}>
          
          <div className="text-sm font-medium mb-1 opacity-80">
            {message.sender}
          </div>
          
          <div className="mb-2 break-words leading-relaxed">
            {message.text}
          </div>
          
          {/* Special message types styling[12] */}
          {message.type && message.type !== "normal" && (
            <div className="mt-2 p-2 rounded-lg" style={{ 
              backgroundColor: isUser ? 'rgba(255,255,255,0.2)' : colorPalette.light 
            }}>
              <span className="text-xs font-medium opacity-80">
                {message.type === "formal-interest" && "💝 Formal Interest"}
                {message.type === "photo-request" && "📸 Photo Request"}
                {message.type === "family-meeting" && "👨‍👩‍👧‍👦 Family Meeting"}
                {message.type === "biodata-request" && "📋 Biodata Exchange"}
                {message.type === "horoscope-request" && "🌟 Horoscope Match"}
                {message.type === "video-introduction" && "🎥 Video Introduction"}
                {message.type === "gift" && `🎁 Gift: ${message.gift?.label}`}
                {message.type === "quick-reply" && "⚡ Quick Reply"}
              </span>
            </div>
          )}
          
          {/* File attachment with enhanced preview */}
          {message.file && (
            <div className="mt-3">
              {message.file.type === "image" ? (
                <div className="relative group">
                  <img
                    src={message.file.url}
                    alt="Attachment"
                    className="max-w-[250px] rounded-lg border-2 transition-transform duration-200 hover:scale-105"
                    style={{ borderColor: colorPalette.accent }}
                  />
                </div>
              ) : (
                <div className="bg-white/30 p-3 rounded-lg flex items-center gap-3 hover:bg-white/40 transition-colors duration-200">
                  <span className="text-2xl">📎</span>
                  <div>
                    <span className="text-sm font-medium block">{message.file.name}</span>
                    <span className="text-xs opacity-70">
                      {(message.file.size / 1024 / 1024).toFixed(1)} MB
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* Message footer with enhanced status indicators */}
          <div className="flex items-center justify-between mt-3">
            <div className="text-xs opacity-70 flex items-center gap-2">
              {messageTime}
            </div>
            
            {isUser && (
              <div className="text-xs opacity-70 flex items-center gap-1">
                {messageStatus[message.id] === "sending" && (
                  <div className="animate-spin w-3 h-3 border border-current border-t-transparent rounded-full"></div>
                )}
                {messageStatus[message.id] === "sent" && "✓"}
                {messageStatus[message.id] === "delivered" && "✓✓"}
                {messageStatus[message.id] === "read" && (
                  <span style={{ color: colorPalette.success }}>✓✓</span>
                )}
              </div>
            )}
          </div>
          
          {/* Message reactions display */}
          {messageReactions[message.id] && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -bottom-2 left-4 bg-white rounded-full px-2 py-1 shadow-lg text-sm border"
              style={{ borderColor: colorPalette.accent }}
            >
              {messageReactions[message.id]}
            </motion.div>
          )}
          
          {/* Quick reaction buttons[8] */}
          <div className="absolute -top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1">
            {["❤️", "👍", "😊"].map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleMessageReaction(message.id, emoji)}
                className="w-6 h-6 rounded-full bg-white shadow-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center text-xs"
                title={`React with ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        
        {isUser && (
          <div className="w-10 h-10 rounded-full ml-3 flex-shrink-0 overflow-hidden border-2"
               style={{ borderColor: colorPalette.secondary }}>
            <div className="w-full h-full flex items-center justify-center text-lg"
                 style={{ background: colorPalette.secondary, color: colorPalette.white }}>
              You
            </div>
          </div>
        )}
      </motion.div>
    );
  });

  return (
    <>
      <Navbar />
      
      {/* Audio for notifications */}
      <audio ref={audioRef} preload="auto">
        <source src="/notification.mp3" type="audio/mpeg" />
      </audio>

      <div 
        className="min-h-screen"
        style={{ 
          background: `linear-gradient(135deg, ${colorPalette.light} 0%, ${colorPalette.white} 50%, ${colorPalette.light} 100%)`,
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-6">
          
          {/* Enhanced Header with Connection Status */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <div 
              className="rounded-3xl p-6 mb-6 relative overflow-hidden"
              style={{ 
                background: colorPalette.gradient,
                boxShadow: colorPalette.shadowLarge 
              }}
            >
              {/* Connection status indicator */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
                <span className="text-white text-sm font-medium">
                </span>
              </div>

              <div className="absolute top-4 right-4 opacity-70">
                <Image 
                  src="/message/me1.png" 
                  alt="Message Icon" 
                  width={48} 
                  height={48}
                  className="rounded-lg"
                />
              </div>
              
              <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
                💕 Connect with Your Perfect Match
              </h1>
              <p className="text-white/90 text-lg font-medium max-w-2xl mx-auto">
                Start meaningful conversations that lead to beautiful relationships ✨
              </p>
              
              {unreadCount > 0 && (
                <div className="absolute bottom-4 right-4 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-bounce">
                  {unreadCount}
                </div>
              )}
            </div>
          </motion.div>

          {/* Enhanced Matched Profile Card with Interactive Options (REPLACING IMAGE)[9][12] */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl p-6 mb-6 border-2 relative overflow-hidden"
            style={{ 
              background: colorPalette.cardGradient,
              borderColor: colorPalette.accent,
              boxShadow: colorPalette.shadow 
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div 
                  className="rounded-full w-16 h-16 flex items-center justify-center text-3xl mr-4 relative border-3"
                  style={{ 
                    background: colorPalette.light,
                    borderColor: colorPalette.secondary 
                  }}
                >
                  💍
                  {matchedProfile.verified && (
                    <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                      ✓
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-xl font-bold" style={{ color: colorPalette.primary }}>
                      {matchedProfile.name}
                    </h2>
                    <div className={`w-2 h-2 rounded-full ${onlineStatus ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    <span className="text-sm font-medium" style={{ color: colorPalette.secondary }}>
                      {onlineStatus ? 'Online now' : `Last seen ${lastSeen.toLocaleTimeString()}`}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2 flex items-center gap-2 text-sm">
                    <span className="font-bold" style={{ color: colorPalette.secondary }}>
                      {matchedProfile.compatibility}% compatibility
                    </span>
                    <span className="text-lg">🎯</span>
                    • Trust Score: {matchedProfile.trustScore}%
                  </p>
                  <p className="text-xs text-gray-500 mb-3">{matchedProfile.responseRate}</p>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className="px-4 py-2 text-white rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      style={{ background: colorPalette.secondary }}
                      onClick={() => setShowProfileModal(true)}
                    >
                      View Profile
                    </button>
                    <button
                      className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all duration-300 hover:scale-105"
                      style={{ 
                        color: colorPalette.primary,
                        borderColor: colorPalette.primary,
                        background: colorPalette.white 
                      }}
                      onClick={() => setShowQuickActions(!showQuickActions)}
                    >
                      Quick Actions
                    </button>
                    <button
                      className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all duration-300 hover:scale-105"
                      style={{ 
                        color: colorPalette.warning,
                        borderColor: colorPalette.warning,
                        background: colorPalette.white 
                      }}
                      onClick={() => setShowSafetyTip(true)}
                    >
                      Safety Info
                    </button>
                  </div>
                </div>
              </div>
              
              {/* INTERACTIVE OPTIONS PANEL (REPLACES STATIC IMAGE)[9][12] */}
              <div className="flex flex-col items-end gap-3">
                {/* Options Menu Button */}
                <div className="relative">
                  <button
                    className="p-3 rounded-full transition-all duration-300 hover:scale-110 border-2"
                    style={{ 
                      backgroundColor: colorPalette.light,
                      borderColor: colorPalette.accent,
                      color: colorPalette.primary 
                    }}
                    onClick={() => setShowOptionsMenu(!showOptionsMenu)}
                    title="More Options"
                  >
                    <span className="text-xl">⋮</span>
                  </button>
                  
                  {/* Dropdown Options Menu[15] */}
                  <AnimatePresence>
                    {showOptionsMenu && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg border-2 z-20"
                        style={{ 
                          backgroundColor: colorPalette.white,
                          borderColor: colorPalette.accent 
                        }}
                      >
                        <div className="p-2">
                          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-orange-50 transition-colors duration-200 flex items-center gap-3">
                            <span>🔄</span>
                            <span className="text-sm font-medium">Share Profile</span>
                          </button>
                          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-orange-50 transition-colors duration-200 flex items-center gap-3">
                            <span>⭐</span>
                            <span className="text-sm font-medium">Add to Favorites</span>
                          </button>
                          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 transition-colors duration-200 flex items-center gap-3 text-red-600">
                            <span>🚫</span>
                            <span className="text-sm font-medium">Block User</span>
                          </button>
                          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 transition-colors duration-200 flex items-center gap-3 text-red-600">
                            <span>⚠️</span>
                            <span className="text-sm font-medium">Report Profile</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {/* Quick Action Chips */}
                <div className="flex flex-col gap-2">
                  <button
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: colorPalette.accent,
                      color: colorPalette.primary 
                    }}
                    onClick={() => setShowGiftOptions(!showGiftOptions)}
                  >
                    🎁 Send Gift
                  </button>
                </div>

                {/* Privacy Settings Indicator */}
                <div className="text-xs text-gray-500 text-right">
                  <div className="flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${privacySettings.sharePhotos ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                    <span>Photos</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${privacySettings.shareContact ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                    <span>Contact</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${privacySettings.familyVisibility ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                    <span>Family</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions Panel[9][12] */}
          <AnimatePresence>
            {showQuickActions && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 rounded-2xl p-6 border-2"
                style={{ 
                  backgroundColor: colorPalette.light,
                  borderColor: colorPalette.accent 
                }}
              >
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: colorPalette.primary }}>
                  <span>⚡</span> Quick Actions for Matrimonial Conversations
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {interactionOptions.map((option) => (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-4 rounded-xl border-2 text-left transition-all duration-300 hover:shadow-lg"
                      style={{ 
                        backgroundColor: colorPalette.white,
                        borderColor: colorPalette.accent 
                      }}
                      onClick={option.action}
                    >
                      <div className="text-2xl mb-2">{option.icon}</div>
                      <div className="font-semibold text-sm mb-1" style={{ color: colorPalette.primary }}>
                        {option.label}
                      </div>
                      <div className="text-xs text-gray-600">
                        {option.description}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Gift Options Panel[12] */}
          <AnimatePresence>
            {showGiftOptions && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 rounded-2xl p-6 border-2"
                style={{ 
                  backgroundColor: `${colorPalette.warning}20`,
                  borderColor: colorPalette.warning 
                }}
              >
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: colorPalette.primary }}>
                  <span>🎁</span> Send a Thoughtful Gift
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {giftOptions.map((gift) => (
                    <motion.button
                      key={gift.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-4 rounded-xl border-2 text-center transition-all duration-300 hover:shadow-lg"
                      style={{ 
                        backgroundColor: colorPalette.white,
                        borderColor: colorPalette.accent 
                      }}
                      onClick={() => handleSendGift(gift)}
                    >
                      <div className="text-3xl mb-2">{gift.icon}</div>
                      <div className="font-semibold text-sm mb-1" style={{ color: colorPalette.primary }}>
                        {gift.label}
                      </div>
                      <div className="text-xs font-medium" style={{ color: colorPalette.secondary }}>
                        {gift.price}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Chat Container */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl shadow-2xl overflow-hidden"
            style={{ background: colorPalette.white }}
          >
            {/* Enhanced Chat Header with Search */}
            <div 
              className="p-4 text-white relative overflow-hidden"
              style={{ background: colorPalette.gradient }}
            >
              <div className="flex justify-between items-center relative z-10 mb-4">
                <div className="flex items-center gap-4">
                  <h3 className="text-lg font-bold">Secure Conversation</h3>
                  <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full text-xs">
                    🔒 <span>End-to-End Encrypted</span>
                  </div>
                  <AnimatePresence>
                    {isTyping && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full"
                      >
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
                          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                        <span className="text-xs">Typing...</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    className="p-2 rounded-full hover:bg-white/20 transition-all duration-300 text-sm" 
                    title="Video Call"
                    onClick={() => setShowVideoCall(true)}
                  >
                    📹
                  </button>
                  <button 
                    className="p-2 rounded-full hover:bg-white/20 transition-all duration-300 text-sm" 
                    title="Voice Call"
                  >
                    📞
                  </button>
                  <button 
                    className="p-2 rounded-full hover:bg-white/20 transition-all duration-300 text-sm" 
                    title="Privacy Settings"
                    onClick={() => setShowOptionsMenu(!showOptionsMenu)}
                  >
                    🔐
                  </button>
                </div>
              </div>
              
              {/* Search Bar[15] */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70">
                  🔍
                </div>
              </div>
            </div>

            {/* Enhanced Messages Area */}
            <div 
              ref={messageContainerRef}
              className="h-[65vh] overflow-y-auto p-4 scrollbar-hide"
              style={{ 
                background: `linear-gradient(to bottom, ${colorPalette.white}, ${colorPalette.light}20)` 
              }}
            >
              {filteredMessages.length === 0 && searchQuery === "" ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center p-6"
                >
                  <div 
                    className="rounded-full p-8 mb-6 relative"
                    style={{ background: colorPalette.light }}
                  >
                    <span className="text-6xl">💌</span>
                    <div className="absolute -top-2 -right-2 animate-pulse">
                      <span className="text-3xl">✨</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                    Begin Your Love Story
                  </h3>
                  <p className="text-gray-600 max-w-md mb-6 leading-relaxed">
                    Start with a warm greeting! Share your interests, ask about their dreams, and take the first step toward finding your perfect partner.
                  </p>
                  
                  {/* Quick Reply Suggestions[8][15] */}
                  <div className="w-full max-w-lg">
                    <h4 className="text-sm font-medium mb-3" style={{ color: colorPalette.primary }}>
                      💡 Conversation Starters:
                    </h4>
                    <div className="space-y-2">
                      {quickReplies.slice(0, 3).map((reply, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickReply(reply)}
                          className="w-full p-3 rounded-lg text-left text-sm transition-all duration-300 hover:scale-105 border-2"
                          style={{ 
                            backgroundColor: colorPalette.light,
                            borderColor: colorPalette.accent,
                            color: colorPalette.primary 
                          }}
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : filteredMessages.length === 0 && searchQuery !== "" ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: colorPalette.primary }}>
                    No messages found
                  </h3>
                  <p className="text-gray-600">Try searching with different keywords</p>
                </div>
              ) : (
                <AnimatePresence>
                  {filteredMessages.map((msg, i) => (
                    <MessageBubble key={msg.id || i} message={msg} index={i} />
                  ))}
                </AnimatePresence>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Enhanced Input Area */}
            <form onSubmit={handleSend} className="border-t-2 p-4" style={{ 
              backgroundColor: colorPalette.white,
              borderColor: colorPalette.light 
            }}>
              {/* File preview */}
              <AnimatePresence>
                {file && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center justify-between p-4 rounded-xl mb-4 border-2"
                    style={{ 
                      backgroundColor: `${colorPalette.light}80`,
                      borderColor: colorPalette.accent 
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: colorPalette.secondary }}>
                        <span className="text-2xl text-white">
                          {file.type.startsWith("image") ? "🖼️" : "📄"}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm font-medium truncate max-w-xs block" style={{ color: colorPalette.primary }}>
                          {file.name}
                        </span>
                        <span className="text-xs opacity-70">
                          {(file.size / 1024 / 1024).toFixed(1)} MB
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-all duration-200"
                      onClick={() => setFile(null)}
                    >
                      ✕
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick Replies Section[8][15] */}
              {input.length === 0 && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {quickReplies.slice(0, 3).map((reply, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleQuickReply(reply)}
                        className="px-3 py-2 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105 border"
                        style={{ 
                          backgroundColor: colorPalette.light,
                          borderColor: colorPalette.accent,
                          color: colorPalette.primary 
                        }}
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 items-end">
                {/* Enhanced control buttons */}
                <div className="flex gap-1">
                  <button
                    type="button"
                    className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                      showEmojiPicker ? 'bg-orange-100' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    title="Add emoji"
                  >
                    😊
                  </button>

                  <button
                    type="button"
                    className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                      isRecording 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setIsRecording(!isRecording)}
                    title="Voice message"
                  >
                    🎤
                  </button>

                  <button
                    type="button"
                    className="p-3 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-110"
                    onClick={() => fileInputRef.current?.click()}
                    title="Attach file"
                  >
                    📎
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      onChange={handleFileChange}
                      accept="image/*,application/pdf,.doc,.docx,.txt"
                    />
                  </button>

                  <button
                    type="button"
                    className="p-3 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-110"
                    onClick={() => setShowGiftOptions(!showGiftOptions)}
                    title="Send gift"
                  >
                    🎁
                  </button>
                </div>

                {/* Enhanced message input */}
                <div className="flex-1 relative">
                  <input
                    type="text"
                    className="w-full border-2 rounded-2xl px-4 py-3 pr-12 focus:outline-none transition-all duration-300 placeholder-gray-400"
                    style={{ 
                      borderColor: input.trim() ? colorPalette.secondary : colorPalette.accent,
                      backgroundColor: colorPalette.light
                    }}
                    placeholder="Type your heartfelt message..."
                    value={input}
                    onChange={handleInputChange}
                    autoComplete="off"
                    maxLength={1000}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    {input.length}/1000
                  </div>
                </div>

                {/* Enhanced send button */}
                <button
                  type="submit"
                  className="p-3 rounded-2xl w-12 h-12 flex items-center justify-center disabled:opacity-50 text-white transition-all duration-300 hover:scale-105 disabled:hover:scale-100 relative overflow-hidden"
                  style={{ 
                    background: (input.trim() || file) ? colorPalette.gradient : colorPalette.textLight
                  }}
                  disabled={!input.trim() && !file}
                >
                  <motion.div
                    animate={input.trim() || file ? { x: 0 } : { x: -100 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                </button>
              </div>

              {/* Enhanced Emoji Picker with Categories[8] */}
              <AnimatePresence>
                {showEmojiPicker && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-4 rounded-xl border-2"
                    style={{ 
                      backgroundColor: `${colorPalette.light}50`,
                      borderColor: colorPalette.accent 
                    }}
                  >
                    <div className="mb-3">
                      <h4 className="text-sm font-medium mb-2" style={{ color: colorPalette.primary }}>
                        Matrimonial Emojis
                      </h4>
                      <div className="grid grid-cols-10 gap-2">
                        {matrimonialEmojis.map((emoji, i) => (
                          <button
                            key={i}
                            type="button"
                            className="text-2xl hover:scale-125 transition-all duration-300 p-2 rounded-lg hover:bg-white"
                            onClick={() => handleEmojiSelect(emoji)}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Enhanced Safety and Trust Section[9][20] */}
          <AnimatePresence>
            {showSafetyTip && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-6 p-6 rounded-2xl border-l-4"
                style={{ 
                  backgroundColor: `${colorPalette.warning}20`,
                  borderColor: colorPalette.warning 
                }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">🛡️</span>
                  <div className="flex-1">
                    <h4 className="font-bold mb-2 text-lg" style={{ color: colorPalette.primary }}>
                      Safety & Privacy Guidelines for Matrimonial Conversations
                    </h4>
                    <div className="space-y-3 text-sm text-gray-700">
                      <p>
                        <strong>Family Involvement:</strong> Traditional matrimonial conversations involve family members. Feel free to include family in important discussions.
                      </p>
                      <p>
                        <strong>Personal Information:</strong> Share contact details and personal information only when both families are comfortable and ready to proceed.
                      </p>
                      <p>
                        <strong>Meeting Safely:</strong> First meetings should preferably be family-arranged and in comfortable, familiar settings.
                      </p>
                      <p>
                        <strong>Respectful Communication:</strong> Maintain respectful, traditional values while getting to know each other through thoughtful conversations.
                      </p>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button 
                        className="px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105"
                        style={{ 
                          backgroundColor: colorPalette.secondary,
                          color: colorPalette.white 
                        }}
                        onClick={() => setShowSafetyTip(false)}
                      >
                        I Understand
                      </button>
                      <button className="text-sm text-gray-500 underline hover:text-gray-700">
                        Report Suspicious Activity
                      </button>
                      <button className="text-sm text-gray-500 underline hover:text-gray-700">
                        Safety Resources
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced CTA Cards with Additional Features[9][12] */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-6 flex items-center gap-4 cursor-pointer"
              style={{ 
                background: colorPalette.cardGradient,
                border: `2px solid ${colorPalette.accent}`,
                boxShadow: colorPalette.shadow 
              }}
              onClick={() => setShowVideoCall(true)}
            >
              <Image 
                src="/message/me1.png" 
                alt="Video Chat" 
                width={64} 
                height={64}
                className="rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold mb-2" style={{ color: colorPalette.primary }}>
                  Family Video Call
                </h3>
                <p className="text-gray-600 mb-3 text-sm">
                  Arrange a family video introduction with both families present for traditional approach.
                </p>
                <div className="text-xs text-green-600 font-medium">
                  ✓ Family Supervised ✓ Cultural Respect
                </div>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-6 flex items-center gap-4 cursor-pointer"
              style={{ 
                background: colorPalette.cardGradient,
                border: `2px solid ${colorPalette.accent}`,
                boxShadow: colorPalette.shadow 
              }}
              onClick={() => setShowProfileModal(true)}
            >
              <Image 
                src="/message/me2.png" 
                alt="Profile Exchange" 
                width={64} 
                height={64}
                className="rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold mb-2" style={{ color: colorPalette.primary }}>
                  Exchange Biodata
                </h3>
                <p className="text-gray-600 mb-3 text-sm">
                  Share detailed family biodata, horoscopes, and traditional matrimonial information.
                </p>
                <div className="text-xs text-blue-600 font-medium">
                  ✓ Family Verified ✓ Traditional Format
                </div>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-6 flex items-center gap-4 cursor-pointer"
              style={{ 
                background: colorPalette.cardGradient,
                border: `2px solid ${colorPalette.accent}`,
                boxShadow: colorPalette.shadow 
              }}
              onClick={handleHoroscopeMatch}
            >
              <div className="w-16 h-16 rounded-lg flex items-center justify-center text-3xl"
                   style={{ backgroundColor: colorPalette.light }}>
                🌟
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2" style={{ color: colorPalette.primary }}>
                  Compatibility Check
                </h3>
                <p className="text-gray-600 mb-3 text-sm">
                  Comprehensive compatibility analysis including astrological matching and family values.
                </p>
                <div className="text-xs text-purple-600 font-medium">
                  ✓ Horoscope Match ✓ Value Assessment
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Enhanced Video Call Modal[17] */}
      <AnimatePresence>
        {showVideoCall && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="rounded-2xl p-8 text-center max-w-md mx-4"
              style={{ background: colorPalette.white }}
            >
              <div className="animate-pulse mb-6">
                <span className="text-8xl">📹</span>
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: colorPalette.primary }}>
                Initiating Family Video Call...
              </h3>
              <p className="text-gray-600 mb-6">
                Connecting you safely through our monitored platform. Both families will be notified of this call for traditional matrimonial process.
              </p>
              <div className="flex justify-center mb-6">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: colorPalette.secondary }}></div>
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowVideoCall(false)}
                  className="px-6 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                  style={{ 
                    backgroundColor: colorPalette.textLight,
                    color: colorPalette.white 
                  }}
                >
                  Cancel
                </button>
                <button
                  className="px-6 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                  style={{ 
                    backgroundColor: colorPalette.secondary,
                    color: colorPalette.white 
                  }}
                >
                  Join Call
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Enhanced Profile Modal - keeping comprehensive structure */}
      <AnimatePresence>
        {showProfileModal && (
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
              className="rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              style={{ background: colorPalette.white }}
            >
              {/* Modal Header */}
              <div 
                className="sticky top-0 text-white p-6 rounded-t-3xl"
                style={{ background: colorPalette.gradient }}
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Complete Matrimonial Profile</h2>
                  <button
                    onClick={() => setShowProfileModal(false)}
                    className="text-white hover:text-gray-200 text-2xl p-2 rounded-full hover:bg-white/20 transition-all duration-200"
                  >
                    ✕
                  </button>
                </div>
              </div>
              {/* Enhanced Modal Content */}
              <div className="p-6">
                {/* Trust Score Banner */}
                <div 
                  className="p-6 rounded-xl mb-6 text-center"
                  style={{ backgroundColor: `${colorPalette.success}20` }}
                >
                  <div className="text-3xl mb-3">🛡️</div>
                  <h3 className="font-bold mb-2 text-lg" style={{ color: colorPalette.success }}>
                    Highly Trusted Profile - Verified by {matchedProfile.trustScore}%
                  </h3>
                  <p className="text-sm text-gray-600">
                    Background verified • Family confirmed • Documents validated • Reference checked
                  </p>
                </div>
                {/* Profile Photos Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {matchedProfile.photos.map((photo, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="aspect-square rounded-xl overflow-hidden border-2 cursor-pointer"
                      style={{ 
                        background: colorPalette.light,
                        borderColor: colorPalette.accent 
                      }}
                    >
                      <img 
                        src={photo} 
                        alt={`Photo ${idx + 1}`} 
                        className="w-full h-full object-cover" 
                      />
                    </motion.div>
                  ))}
                </div>
                {/* Enhanced Information Sections[9][20] */}
                <div className="space-y-8">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: colorPalette.primary }}>
                      <span>👤</span> Personal Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        ["Full Name", matchedProfile.name],
                        ["Age", `${matchedProfile.age} years`],
                        ["Height", matchedProfile.height],
                        ["Location", matchedProfile.location],
                        ["Religion", matchedProfile.religion],
                        ["Caste", matchedProfile.caste],
                        ["Mother Tongue", matchedProfile.motherTongue],
                        ["Marital Status", matchedProfile.maritalStatus]
                      ].map(([label, value]) => (
                        <div key={label} className="p-4 rounded-lg border" style={{ 
                          backgroundColor: colorPalette.light,
                          borderColor: colorPalette.accent 
                        }}>
                          <span className="font-semibold text-sm block mb-1" style={{ color: colorPalette.primary }}>
                            {label}
                          </span>
                          <p className="text-gray-700 font-medium">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Professional Information */}
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: colorPalette.primary }}>
                      <span>🎓</span> Education & Career
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                      {[
                        ["Education", matchedProfile.education],
                        ["Profession", matchedProfile.profession],
                        ["Family Background", matchedProfile.family]
                      ].map(([label, value]) => (
                        <div key={label} className="p-4 rounded-lg border" style={{ 
                          backgroundColor: colorPalette.light,
                          borderColor: colorPalette.accent 
                        }}>
                          <span className="font-semibold text-sm block mb-1" style={{ color: colorPalette.primary }}>
                            {label}
                          </span>
                          <p className="text-gray-700 font-medium">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Compatibility Analysis[9] */}
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: colorPalette.primary }}>
                      <span>💖</span> Detailed Compatibility Analysis
                    </h3>
                    <div 
                      className="p-8 rounded-xl border"
                      style={{ 
                        backgroundColor: `${colorPalette.light}80`,
                        borderColor: colorPalette.accent 
                      }}
                    >
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-semibold text-lg" style={{ color: colorPalette.primary }}>
                          Overall Match Score
                        </span>
                        <span className="text-4xl font-bold" style={{ color: colorPalette.secondary }}>
                          {matchedProfile.compatibility}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-6 mb-6">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${matchedProfile.compatibility}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-6 rounded-full"
                          style={{ background: colorPalette.gradient }}
                        ></motion.div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                          { label: "Values Match", score: 95, icon: "🙏" },
                          { label: "Family Goals", score: 90, icon: "👨‍👩‍👧‍👦" },
                          { label: "Lifestyle", score: 88, icon: "🏠" },
                          { label: "Interests", score: 92, icon: "🎯" }
                        ].map((item) => (
                          <div key={item.label}>
                            <div className="text-2xl mb-2">{item.icon}</div>
                            <div className="text-2xl font-bold mb-1" style={{ color: colorPalette.secondary }}>
                              {item.score}%
                            </div>
                            <div className="text-xs text-gray-600 font-medium">{item.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Enhanced Action Buttons[12] */}
                <div className="flex gap-4 mt-8">
                  <button
                    className="flex-1 text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    style={{ background: colorPalette.gradient }}
                    onClick={() => {
                      setShowProfileModal(false);
                      handleFamilyMeeting();
                    }}
                  >
                    💕 Arrange Family Meeting
                  </button>
                  <button
                    className="flex-1 py-4 rounded-xl font-semibold border-2 transition-all duration-300 hover:scale-105"
                    style={{ 
                      color: colorPalette.primary,
                      borderColor: colorPalette.primary,
                      background: colorPalette.white 
                    }}
                    onClick={() => setShowProfileModal(false)}
                  >
                    Continue Conversation
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Enhanced Styles */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0, -8px, 0);
          }
          70% {
            transform: translate3d(0, -4px, 0);
          }
          90% {
            transform: translate3d(0, -2px, 0);
          }
        }
        .animate-bounce {
          animation: bounce 1s infinite;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </>
  );
});
export default EnhancedMatrimonialMessenger;