'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Select from "react-select";
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSearch, 
  FaFilter, 
  FaSave, 
  FaHeart, 
  FaUser, 
  FaMapMarkerAlt, 
  FaGraduationCap, 
  FaBriefcase, 
  FaStar, 
  FaShieldAlt,
  FaCog,
  FaEye,
  FaRobot,
  FaThumbsUp,
  FaThumbsDown,
  FaBookmark,
  FaClock,
  FaArrowRight,
  FaTimes,
  FaLightbulb,
  FaChartLine,
  FaUsers,
  FaVideo,
  FaComments,
  FaBell,
  FaGift,
  FaPlay,
  FaDownload,
  FaShare,
  FaMagic,
  FaHandSparkles, // Fixed: Using FaHandSparkles instead of FaSparkles
  FaGem,
  FaCrown,
  FaInfinity
} from 'react-icons/fa';

export default function EnhancedProfileSearch() {
  const [activeTab, setActiveTab] = useState('smart-search');
  const [matrimonyId, setMatrimonyId] = useState('');
  const [isValidProfile, setIsValidProfile] = useState(false);
  const [debouncedId, setDebouncedId] = useState('');
  const [imageError, setImageError] = useState(false);
  const router = useRouter();
  
  // Enhanced state management
  const [searchMode, setSearchMode] = useState('intelligent');
  const [savedSearches, setSavedSearches] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [compatibilityScore, setCompatibilityScore] = useState(85);
  const [isLoading, setIsLoading] = useState(false);
  const [showAiInsights, setShowAiInsights] = useState(true);
  const [smartFilters, setSmartFilters] = useState([]);
  const [searchTips, setSearchTips] = useState([]);
  const [realTimeMatches, setRealTimeMatches] = useState(247);
  
  // Advanced filters
  const [minAge, setMinAge] = useState(22);
  const [maxAge, setMaxAge] = useState(32);
  const [minHeight, setMinHeight] = useState("5'3\"");
  const [maxHeight, setMaxHeight] = useState("6'2\"");
  
  // Lifestyle and personality filters
  const [lifestyleCompatibility, setLifestyleCompatibility] = useState([]);
  const [personalityType, setPersonalityType] = useState([]);
  const [hobbiesInterests, setHobbiesInterests] = useState([]);
  const [valueSystem, setValueSystem] = useState([]);
  const [communicationStyle, setCommunicationStyle] = useState([]);
  const [futureGoals, setFutureGoals] = useState([]);
  const [familyOrientation, setFamilyOrientation] = useState([]);
  
  // AI-powered features
  const [behaviorBasedMatching, setBehaviorBasedMatching] = useState(true);
  const [predictiveAnalytics, setPredictiveAnalytics] = useState(true);
  const [autoRefineSearch, setAutoRefineSearch] = useState(false);
  const [smartNotifications, setSmartNotifications] = useState(true);
  const [deepCompatibilityAnalysis, setDeepCompatibilityAnalysis] = useState(false);
  
  // Enhanced options
  const personalityTypes = [
    { value: "analytical", label: "Analytical Thinker" },
    { value: "creative", label: "Creative Soul" },
    { value: "empathetic", label: "Empathetic Listener" },
    { value: "adventurous", label: "Adventure Seeker" },
    { value: "intellectual", label: "Intellectual" },
    { value: "social", label: "Social Butterfly" },
    { value: "independent", label: "Independent Spirit" },
    { value: "family-oriented", label: "Family-Oriented" },
    { value: "ambitious", label: "Career Ambitious" },
    { value: "spiritual", label: "Spiritually Inclined" }
  ];

  const hobbiesOptions = [
    { value: "travel", label: "Travel & Exploration" },
    { value: "culinary", label: "Culinary Adventures" },
    { value: "fitness", label: "Fitness & Wellness" },
    { value: "arts", label: "Arts & Culture" },
    { value: "technology", label: "Technology & Innovation" },
    { value: "nature", label: "Nature & Outdoors" },
    { value: "music", label: "Music & Entertainment" },
    { value: "literature", label: "Literature & Writing" },
    { value: "sports", label: "Sports & Recreation" },
    { value: "volunteering", label: "Social Causes" },
    { value: "entrepreneurship", label: "Business & Entrepreneurship" },
    { value: "mindfulness", label: "Mindfulness & Meditation" }
  ];

  const lifestyleOptions = [
    { value: "health_conscious", label: "Health & Wellness Focused" },
    { value: "work_life_balance", label: "Work-Life Balance" },
    { value: "luxury_lifestyle", label: "Luxury Lifestyle" },
    { value: "minimalist", label: "Minimalist Living" },
    { value: "eco_conscious", label: "Environmentally Conscious" },
    { value: "tech_savvy", label: "Technology Enthusiast" },
    { value: "cultural_enthusiast", label: "Cultural Explorer" },
    { value: "social_networker", label: "Social Networker" },
    { value: "homebody", label: "Homebody & Cozy" },
    { value: "globe_trotter", label: "Global Traveler" }
  ];

  const valueSystemOptions = [
    { value: "traditional", label: "Traditional Values" },
    { value: "progressive", label: "Progressive Mindset" },
    { value: "spiritual", label: "Spiritual Growth" },
    { value: "humanitarian", label: "Humanitarian Causes" },
    { value: "achievement", label: "Achievement Oriented" },
    { value: "family_first", label: "Family First" },
    { value: "authenticity", label: "Authenticity & Honesty" },
    { value: "growth_mindset", label: "Continuous Learning" }
  ];

  // Enhanced search tabs
  const searchTabs = [
    { id: 'smart-search', label: 'Smart Match', icon: FaMagic, description: 'AI-powered intelligent matching' },
    { id: 'profile-id', label: 'Profile ID', icon: FaUser, description: 'Search by specific profile' },
    { id: 'advanced', label: 'Advanced', icon: FaCog, description: 'Detailed filtering options' },
    { id: 'compatibility', label: 'Compatibility', icon: FaHeart, description: 'Deep compatibility analysis' },
    { id: 'premium', label: 'Premium Search', icon: FaCrown, description: 'Exclusive premium features' }
  ];

  // AI-powered search suggestions
  const intelligentSuggestions = [
    { 
      title: "High Compatibility Matches", 
      description: "Profiles with 90%+ compatibility based on your preferences",
      icon: FaHandSparkles, // Fixed: Using FaHandSparkles
      count: 23,
      color: "from-orange-400 to-red-400"
    },
    { 
      title: "Recently Active Profiles", 
      description: "Users who were online in the last 24 hours",
      icon: FaClock,
      count: 45,
      color: "from-amber-400 to-orange-400"
    },
    { 
      title: "Verified Premium Members", 
      description: "Fully verified profiles with premium memberships",
      icon: FaShieldAlt,
      count: 67,
      color: "from-yellow-400 to-amber-400"
    },
    { 
      title: "Similar Interests Match", 
      description: "Profiles sharing your hobbies and lifestyle preferences",
      icon: FaStar,
      count: 34,
      color: "from-orange-500 to-red-500"
    },
    { 
      title: "Career-Oriented Matches", 
      description: "Professionals with similar career aspirations",
      icon: FaBriefcase,
      count: 28,
      color: "from-red-400 to-orange-400"
    },
    { 
      title: "Location-Based Matches", 
      description: "Nearby profiles within your preferred distance",
      icon: FaMapMarkerAlt,
      count: 52,
      color: "from-amber-500 to-yellow-400"
    }
  ];

  // Enhanced component styles using earth tones
  const earthToneStyles = {
    primary: '#7B4019',
    vibrantOrange: '#FF7F32', 
    warmPeach: '#FFAB7A',
    creamBeige: '#FFF2CC',
    gradientBg: 'linear-gradient(135deg, #FFF2CC 0%, #FFAB7A 50%, #FF7F32 100%)',
    cardBg: 'rgba(255, 255, 255, 0.8)',
    borderColor: 'rgba(123, 64, 25, 0.2)'
  };

  // AI Insights Component with earth tones
  const AIInsightsPanel = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="backdrop-blur-lg p-8 rounded-3xl border shadow-2xl mb-8"
      style={{
        backgroundColor: earthToneStyles.cardBg,
        borderColor: earthToneStyles.borderColor,
        background: `linear-gradient(135deg, rgba(255, 242, 204, 0.9) 0%, rgba(255, 171, 122, 0.1) 100%)`
      }}
    >
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mr-4"
             style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`}}>
          <FaRobot className="text-2xl text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold" style={{color: earthToneStyles.primary}}>
            AI Matchmaking Intelligence
          </h3>
          <p className="text-gray-600">Advanced compatibility analysis for better matches</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border"
             style={{borderColor: earthToneStyles.borderColor}}>
          <h4 className="font-bold mb-3" style={{color: earthToneStyles.primary}}>
            Compatibility Score
          </h4>
          <div className="flex items-center mb-3">
            <div className="w-full bg-gray-200 rounded-full h-3 mr-3">
              <div 
                className="h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${compatibilityScore}%`,
                  background: `linear-gradient(90deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.warmPeach})`
                }}
              />
            </div>
            <span className="text-lg font-bold" style={{color: earthToneStyles.primary}}>
              {compatibilityScore}%
            </span>
          </div>
          <p className="text-sm text-gray-600">Based on your preferences and behavior</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border"
             style={{borderColor: earthToneStyles.borderColor}}>
          <h4 className="font-bold mb-3" style={{color: earthToneStyles.primary}}>
            Active Matches
          </h4>
          <div className="flex items-center mb-3">
            <FaUsers className="text-3xl mr-3" style={{color: earthToneStyles.vibrantOrange}} />
            <span className="text-2xl font-bold" style={{color: earthToneStyles.primary}}>
              {realTimeMatches}
            </span>
          </div>
          <p className="text-sm text-gray-600">Real-time available matches</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border"
             style={{borderColor: earthToneStyles.borderColor}}>
          <h4 className="font-bold mb-3" style={{color: earthToneStyles.primary}}>
            Success Rate
          </h4>
          <div className="flex items-center mb-3">
            <FaHeart className="text-3xl mr-3" style={{color: earthToneStyles.vibrantOrange}} />
            <span className="text-2xl font-bold" style={{color: earthToneStyles.primary}}>
              94%
            </span>
          </div>
          <p className="text-sm text-gray-600">Match success prediction</p>
        </div>
      </div>
      
      <div className="mt-6 p-4 rounded-xl" style={{backgroundColor: earthToneStyles.warmPeach + '20'}}>
        <h4 className="font-bold mb-3" style={{color: earthToneStyles.primary}}>
          AI Recommendations
        </h4>
        <div className="flex flex-wrap gap-2">
          {["Expand age range by 2 years", "Include creative professionals", "Consider nearby cities"].map((suggestion, index) => (
            <button
              key={index}
              className="px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: earthToneStyles.warmPeach,
                color: earthToneStyles.primary
              }}
              aria-label={`AI suggestion: ${suggestion}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );

  // Enhanced Search Card Component
  const IntelligentSearchCard = ({ suggestion, index }) => (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="p-6 rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300 text-left w-full group"
      style={{backgroundColor: earthToneStyles.cardBg, borderColor: earthToneStyles.borderColor}}
      aria-label={`Search for ${suggestion.title}: ${suggestion.description}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${suggestion.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <suggestion.icon className="text-xl text-white" />
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{color: earthToneStyles.primary}}>
            {suggestion.count}
          </div>
          <div className="text-xs text-gray-500">available</div>
        </div>
      </div>
      
      <h4 className="text-lg font-bold mb-2 group-hover:text-opacity-80 transition-colors"
          style={{color: earthToneStyles.primary}}>
        {suggestion.title}
      </h4>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {suggestion.description}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium px-3 py-1 rounded-full"
              style={{backgroundColor: earthToneStyles.warmPeach, color: earthToneStyles.primary}}>
          Intelligent Match
        </span>
        <FaArrowRight className="text-gray-400 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300" />
      </div>
    </motion.button>
  );

  // Smart Filter Component with earth tones
  const SmartFilterCard = ({ title, options, value, onChange, icon: Icon, description }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="backdrop-blur-sm p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300"
      style={{backgroundColor: earthToneStyles.cardBg, borderColor: earthToneStyles.borderColor}}
    >
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center mr-3"
             style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.warmPeach})`}}>
          <Icon className="text-lg text-white" />
        </div>
        <div>
          <h4 className="text-lg font-bold" style={{color: earthToneStyles.primary}}>{title}</h4>
          {description && <p className="text-xs text-gray-500">{description}</p>}
        </div>
      </div>
      <Select
        options={options}
        isMulti
        value={value}
        onChange={onChange}
        placeholder={`Select ${title.toLowerCase()}`}
        className="w-full"
        aria-label={`Select ${title.toLowerCase()}`}
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? earthToneStyles.vibrantOrange : earthToneStyles.borderColor,
            boxShadow: state.isFocused ? `0 0 0 3px ${earthToneStyles.vibrantOrange}20` : "none",
            borderRadius: "12px",
            padding: "4px",
            backgroundColor: "rgba(255, 255, 255, 0.9)"
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: earthToneStyles.warmPeach + '40',
            borderRadius: "8px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: earthToneStyles.primary,
            fontWeight: "500",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: earthToneStyles.primary,
            ':hover': {
              backgroundColor: earthToneStyles.vibrantOrange,
              color: 'white',
            },
          }),
        }}
      />
    </motion.div>
  );

  // CTA Section Component
  const CTASection = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="my-12"
    >
      <div className="backdrop-blur-lg rounded-3xl border shadow-2xl overflow-hidden"
           style={{backgroundColor: earthToneStyles.cardBg, borderColor: earthToneStyles.borderColor}}>
        <div className="grid lg:grid-cols-2 gap-0 items-center">
          {/* Content Side */}
          <div className="p-12 lg:p-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{color: earthToneStyles.primary}}>
              Discover Your Perfect Match Today!
            </h2>
            <p className="text-xl mb-8 leading-relaxed" style={{color: earthToneStyles.primary}}>
              Join thousands of successful couples who found love through our advanced AI-powered matching system. 
              Our intelligent algorithms analyze compatibility on multiple dimensions to find your ideal life partner.
            </p>
            
            {/* Feature Highlights */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                     style={{backgroundColor: earthToneStyles.vibrantOrange}}>
                  <span className="text-white text-sm">✓</span>
                </div>
                <span style={{color: earthToneStyles.primary}}>Advanced AI Compatibility Matching</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                     style={{backgroundColor: earthToneStyles.vibrantOrange}}>
                  <span className="text-white text-sm">✓</span>
                </div>
                <span style={{color: earthToneStyles.primary}}>100% Verified Premium Profiles</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                     style={{backgroundColor: earthToneStyles.vibrantOrange}}>
                  <span className="text-white text-sm">✓</span>
                </div>
                <span style={{color: earthToneStyles.primary}}>Personalized Matchmaking Consultant</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                     style={{backgroundColor: earthToneStyles.vibrantOrange}}>
                  <span className="text-white text-sm">✓</span>
                </div>
                <span style={{color: earthToneStyles.primary}}>Private & Secure Communication</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`}}
                onClick={() => router.push("/premium")}
                aria-label="Start Premium Search to find your perfect match"
              >
                <FaCrown className="text-xl" />
                <span>Start Premium Search 💕</span>
              </button>
              <button
                className="border-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  borderColor: earthToneStyles.vibrantOrange, 
                  color: earthToneStyles.vibrantOrange,
                  backgroundColor: 'rgba(255, 255, 255, 0.8)'
                }}
                onClick={() => setActiveTab('advanced')}
                aria-label="Explore Advanced Search options"
              >
                Explore Advanced Search
              </button>
            </div>
          </div>
          
          {/* Image Side */}
          <div className="relative h-96 lg:h-full min-h-[500px]">
            {!imageError ? (
              <img 
                src="/matches/mat.jpg" 
                alt="Happy couple celebrating their successful match through SoulLink advanced search" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (e.target.src.includes('/matches/mat.jpg')) {
                    e.target.src = '/mat.jpg';
                  } else {
                    setImageError(true);
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }
                }}
              />
            ) : null}
            
            {/* Enhanced Fallback Content */}
            <div className={`w-full h-full ${imageError ? 'flex' : 'hidden'} items-center justify-center`}
                 style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.warmPeach})`}}>
              <div className="text-center text-white p-8">
                <div className="text-8xl mb-6">💑</div>
                <h3 className="text-4xl font-bold mb-4">Find Your Soulmate</h3>
                <p className="text-xl opacity-90 mb-6">Advanced matching for perfect compatibility</p>
                <div className="grid grid-cols-1 gap-4 text-lg">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-3xl font-bold">50K+</div>
                    <div className="opacity-90">Successful Matches</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-3xl font-bold">94%</div>
                    <div className="opacity-90">Compatibility Rate</div>
                  </div>
                </div>
                <div className="mt-6 text-6xl space-x-4">💕 ✨ 💍</div>
              </div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  // Main render
  return (
    <>
      <style jsx global>{`
        :root {
          --rich-brown: #7B4019;
          --vibrant-orange: #FF7F32;
          --warm-peach: #FFAB7A;
          --cream-beige: #FFF2CC;
        }
      `}</style>

      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full -top-20 -left-20 animate-pulse" 
             style={{background: 'linear-gradient(135deg, #FFAB7A20, #FF7F3220)'}}></div>
        <div className="absolute w-80 h-80 rounded-full -bottom-16 -right-16 animate-pulse" 
             style={{background: 'linear-gradient(135deg, #FFF2CC30, #FFAB7A20)'}}></div>
        <div className="absolute w-64 h-64 rounded-full top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" 
             style={{background: 'linear-gradient(135deg, #FF7F3220, #7B401920)'}}></div>
      </div>

      <div className="min-h-screen py-8 px-4" style={{background: earthToneStyles.gradientBg}}>
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{color: earthToneStyles.primary}}>
              Find Your
              <br />
              <span className="relative">
                Perfect Match
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-1 rounded-full"
                     style={{background: `linear-gradient(90deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.warmPeach})`}}></div>
              </span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed" style={{color: earthToneStyles.primary}}>
              Advanced AI-powered search technology to discover your ideal life partner with precision and care
            </p>
          </motion.div>

          {/* Enhanced Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-12"
            style={{backgroundColor: earthToneStyles.cardBg, borderColor: earthToneStyles.borderColor}}
          >
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {searchTabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center space-y-3 p-6 rounded-2xl font-bold transition-all duration-300 text-center group ${
                      activeTab === tab.id
                        ? 'text-white shadow-2xl transform scale-105'
                        : 'text-gray-700 hover:shadow-lg hover:scale-102'
                    }`}
                    style={activeTab === tab.id ? 
                      {background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`} : 
                      {backgroundColor: 'rgba(255, 255, 255, 0.7)', borderColor: earthToneStyles.borderColor}
                    }
                    aria-label={`${tab.label}: ${tab.description}`}
                  >
                    <IconComponent className="text-2xl group-hover:scale-110 transition-transform duration-300" />
                    <div>
                      <div className="text-lg font-bold">{tab.label}</div>
                      <div className={`text-xs ${activeTab === tab.id ? 'text-white/80' : 'text-gray-500'}`}>
                        {tab.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'smart-search' && (
              <motion.div
                key="smart-search"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                {/* AI Insights Panel */}
                <AIInsightsPanel />

                {/* Intelligent Search Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {intelligentSuggestions.map((suggestion, index) => (
                    <IntelligentSearchCard
                      key={suggestion.title}
                      suggestion={suggestion}
                      index={index}
                    />
                  ))}
                </motion.div>

                {/* CTA Section */}
                <CTASection />

                {/* Enhanced Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                  <button
                    onClick={() => setIsLoading(true)}
                    disabled={isLoading}
                    className="w-full md:w-auto text-white px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3"
                    style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`}}
                    aria-label="Start Intelligent Search for potential matches"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                        <span>Finding Matches...</span>
                      </>
                    ) : (
                      <>
                        <FaMagic className="text-xl" />
                        <span>Start Intelligent Search</span>
                      </>
                    )}
                  </button>
                  
                  <button 
                    className="w-full md:w-auto bg-white px-8 py-6 rounded-2xl font-bold text-xl border-2 hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3"
                    style={{borderColor: earthToneStyles.vibrantOrange, color: earthToneStyles.vibrantOrange}}
                    aria-label="Save current search preferences"
                  >
                    <FaSave className="text-lg" />
                    <span>Save Search Preferences</span>
                  </button>
                  
                  <button 
                    className="w-full md:w-auto text-white px-8 py-6 rounded-2xl font-bold text-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
                    style={{background: `linear-gradient(135deg, ${earthToneStyles.warmPeach}, ${earthToneStyles.vibrantOrange})`}}
                    aria-label="Export search results"
                  >
                    <FaDownload className="text-lg" />
                    <span>Export Results</span>
                  </button>
                </motion.div>
              </motion.div>
            )}

            {/* Advanced Search Tab */}
            {activeTab === 'advanced' && (
              <motion.div
                key="advanced"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                {/* Basic Preferences */}
                <div className="backdrop-blur-lg p-8 rounded-3xl shadow-2xl border"
                     style={{backgroundColor: earthToneStyles.cardBg, borderColor: earthToneStyles.borderColor}}>
                  <h3 className="text-2xl font-bold mb-6 flex items-center" style={{color: earthToneStyles.primary}}>
                    <FaUser className="mr-4 text-3xl" />
                    Essential Preferences
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Age Range with Enhanced UI */}
                    <div>
                      <label className="block font-bold text-lg mb-4" style={{color: earthToneStyles.primary}}>
                        Age Range ({minAge} - {maxAge} years)
                      </label>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2" style={{color: earthToneStyles.primary}}>
                            <span>Minimum: {minAge} years</span>
                          </div>
                          <input
                            type="range"
                            min="18"
                            max="60"
                            value={minAge}
                            onChange={(e) => setMinAge(Number(e.target.value))}
                            className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                            style={{background: `linear-gradient(90deg, ${earthToneStyles.warmPeach}, ${earthToneStyles.vibrantOrange})`}}
                            aria-label={`Minimum age preference: ${minAge} years`}
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2" style={{color: earthToneStyles.primary}}>
                            <span>Maximum: {maxAge} years</span>
                          </div>
                          <input
                            type="range"
                            min="18"
                            max="60"
                            value={maxAge}
                            onChange={(e) => setMaxAge(Number(e.target.value))}
                            className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                            style={{background: `linear-gradient(90deg, ${earthToneStyles.warmPeach}, ${earthToneStyles.vibrantOrange})`}}
                            aria-label={`Maximum age preference: ${maxAge} years`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Location Preferences */}
                    <div>
                      <label className="block font-bold text-lg mb-4" style={{color: earthToneStyles.primary}}>
                        <FaMapMarkerAlt className="inline mr-2" />
                        Location & Distance
                      </label>
                      <div className="space-y-4">
                        <Select
                          options={[
                            { value: "within_5km", label: "Within 5 km" },
                            { value: "within_15km", label: "Within 15 km" },
                            { value: "within_50km", label: "Within 50 km" },
                            { value: "same_city", label: "Same City" },
                            { value: "same_state", label: "Same State" },
                            { value: "anywhere_india", label: "Anywhere in India" },
                            { value: "international", label: "International" }
                          ]}
                          placeholder="Select distance preference"
                          className="w-full"
                          aria-label="Select distance preference for potential matches"
                          styles={{
                            control: (base) => ({
                              ...base,
                              borderColor: earthToneStyles.borderColor,
                              borderRadius: "12px",
                              padding: "4px",
                            }),
                          }}
                        />
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm" style={{color: earthToneStyles.primary}}>
                              Open to relocation
                            </span>
                          </label>
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm" style={{color: earthToneStyles.primary}}>
                              Long-distance relationship
                            </span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Education & Career */}
                    <div>
                      <label className="block font-bold text-lg mb-4" style={{color: earthToneStyles.primary}}>
                        <FaGraduationCap className="inline mr-2" />
                        Education & Career
                      </label>
                      <div className="space-y-4">
                        <Select
                          options={[
                            { value: "high_school", label: "High School" },
                            { value: "diploma", label: "Diploma" },
                            { value: "undergraduate", label: "Bachelor's Degree" },
                            { value: "graduate", label: "Master's Degree" },
                            { value: "doctorate", label: "Doctorate/PhD" },
                            { value: "professional", label: "Professional Course" },
                            { value: "trade", label: "Trade/Vocational" }
                          ]}
                          isMulti
                          placeholder="Select education levels"
                          className="w-full"
                          aria-label="Select preferred education levels"
                        />
                        <Select
                          options={[
                            { value: "engineering", label: "Engineering/IT" },
                            { value: "medicine", label: "Medicine/Healthcare" },
                            { value: "business", label: "Business/Finance" },
                            { value: "education", label: "Education" },
                            { value: "creative", label: "Creative/Arts" },
                            { value: "government", label: "Government Job" },
                            { value: "entrepreneur", label: "Business Owner" }
                          ]}
                          isMulti
                          placeholder="Select career fields"
                          className="w-full"
                          aria-label="Select preferred career fields"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lifestyle & Personality Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SmartFilterCard
                    title="Personality Types"
                    description="Core personality traits and characteristics"
                    options={personalityTypes}
                    value={personalityType}
                    onChange={setPersonalityType}
                    icon={FaHeart}
                  />
                  
                  <SmartFilterCard
                    title="Hobbies & Interests"
                    description="Shared activities and passions"
                    options={hobbiesOptions}
                    value={hobbiesInterests}
                    onChange={setHobbiesInterests}
                    icon={FaStar}
                  />
                  
                  <SmartFilterCard
                    title="Lifestyle Preferences"
                    description="Daily life and living preferences"
                    options={lifestyleOptions}
                    value={lifestyleCompatibility}
                    onChange={setLifestyleCompatibility}
                    icon={FaUsers}
                  />
                  
                  <SmartFilterCard
                    title="Value System"
                    description="Core beliefs and life principles"
                    options={valueSystemOptions}
                    value={valueSystem}
                    onChange={setValueSystem}
                    icon={FaGem}
                  />
                </div>

                {/* AI-Powered Matching Features */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="backdrop-blur-lg p-8 rounded-3xl shadow-2xl border"
                  style={{
                    backgroundColor: earthToneStyles.cardBg,
                    borderColor: earthToneStyles.borderColor,
                    background: `linear-gradient(135deg, rgba(255, 171, 122, 0.1) 0%, rgba(255, 242, 204, 0.9) 100%)`
                  }}
                >
                  <h3 className="text-2xl font-bold mb-6 flex items-center" style={{color: earthToneStyles.primary}}>
                    <FaRobot className="mr-4 text-3xl" />
                    Advanced AI Features
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <label className="flex items-center space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/50 transition-all duration-200">
                        <input
                          type="checkbox"
                          checked={behaviorBasedMatching}
                          onChange={(e) => setBehaviorBasedMatching(e.target.checked)}
                          className="w-5 h-5 rounded"
                          aria-describedby="behavior-matching-desc"
                        />
                        <div className="flex-1">
                          <div className="font-bold flex items-center" style={{color: earthToneStyles.primary}}>
                            <FaLightbulb className="mr-2 text-lg" />
                            Behavior-Based Matching
                          </div>
                          <div id="behavior-matching-desc" className="text-sm text-gray-600">
                            Analyze interaction patterns for better compatibility
                          </div>
                        </div>
                      </label>
                      
                      <label className="flex items-center space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/50 transition-all duration-200">
                        <input
                          type="checkbox"
                          checked={predictiveAnalytics}
                          onChange={(e) => setPredictiveAnalytics(e.target.checked)}
                          className="w-5 h-5 rounded"
                          aria-describedby="predictive-analytics-desc"
                        />
                        <div className="flex-1">
                          <div className="font-bold flex items-center" style={{color: earthToneStyles.primary}}>
                            <FaChartLine className="mr-2 text-lg" />
                            Predictive Analytics
                          </div>
                          <div id="predictive-analytics-desc" className="text-sm text-gray-600">
                            Predict relationship success probability
                          </div>
                        </div>
                      </label>

                      <label className="flex items-center space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/50 transition-all duration-200">
                        <input
                          type="checkbox"
                          checked={deepCompatibilityAnalysis}
                          onChange={(e) => setDeepCompatibilityAnalysis(e.target.checked)}
                          className="w-5 h-5 rounded"
                          aria-describedby="deep-compatibility-desc"
                        />
                        <div className="flex-1">
                          <div className="font-bold flex items-center" style={{color: earthToneStyles.primary}}>
                            <FaInfinity className="mr-2 text-lg" />
                            Deep Compatibility Analysis
                          </div>
                          <div id="deep-compatibility-desc" className="text-sm text-gray-600">
                            Multi-dimensional compatibility scoring
                          </div>
                        </div>
                      </label>
                    </div>
                    
                    <div className="space-y-6">
                      <label className="flex items-center space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/50 transition-all duration-200">
                        <input
                          type="checkbox"
                          checked={autoRefineSearch}
                          onChange={(e) => setAutoRefineSearch(e.target.checked)}
                          className="w-5 h-5 rounded"
                          aria-describedby="auto-refine-desc"
                        />
                        <div className="flex-1">
                          <div className="font-bold flex items-center" style={{color: earthToneStyles.primary}}>
                            <FaCog className="mr-2 text-lg" />
                            Auto-Refine Search
                          </div>
                          <div id="auto-refine-desc" className="text-sm text-gray-600">
                            Automatically improve search based on interactions
                          </div>
                        </div>
                      </label>
                      
                      <label className="flex items-center space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/50 transition-all duration-200">
                        <input
                          type="checkbox"
                          checked={smartNotifications}
                          onChange={(e) => setSmartNotifications(e.target.checked)}
                          className="w-5 h-5 rounded"
                          aria-describedby="smart-notifications-desc"
                        />
                        <div className="flex-1">
                          <div className="font-bold flex items-center" style={{color: earthToneStyles.primary}}>
                            <FaBell className="mr-2 text-lg" />
                            Smart Notifications
                          </div>
                          <div id="smart-notifications-desc" className="text-sm text-gray-600">
                            Intelligent alerts for high-potential matches
                          </div>
                        </div>
                      </label>

                      <div className="p-4 rounded-xl" style={{backgroundColor: earthToneStyles.warmPeach + '30'}}>
                        <div className="font-bold mb-2" style={{color: earthToneStyles.primary}}>
                          <FaHandSparkles className="inline mr-2" />
                          AI Compatibility Score: {compatibilityScore}%
                        </div>
                        <div className="text-sm text-gray-600">
                          Based on your current preferences and behavior patterns
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Enhanced Search Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                  <button
                    onClick={() => setIsLoading(true)}
                    disabled={isLoading}
                    className="w-full md:w-auto text-white px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3"
                    style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`}}
                    aria-label="Find advanced matches based on selected criteria"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                        <span>Searching Profiles...</span>
                      </>
                    ) : (
                      <>
                        <FaSearch className="text-xl" />
                        <span>Find Advanced Matches</span>
                      </>
                    )}
                  </button>
                  
                  <button 
                    className="w-full md:w-auto bg-white px-8 py-6 rounded-2xl font-bold text-xl border-2 hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3"
                    style={{borderColor: earthToneStyles.vibrantOrange, color: earthToneStyles.vibrantOrange}}
                    aria-label="Save advanced search criteria"
                  >
                    <FaSave className="text-lg" />
                    <span>Save Advanced Search</span>
                  </button>
                  
                  <button 
                    className="w-full md:w-auto text-white px-8 py-6 rounded-2xl font-bold text-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
                    style={{background: `linear-gradient(135deg, ${earthToneStyles.warmPeach}, ${earthToneStyles.vibrantOrange})`}}
                    aria-label="Apply selected filters to search"
                  >
                    <FaFilter className="text-lg" />
                    <span>Apply Filters</span>
                  </button>
                </motion.div>
              </motion.div>
            )}

            {/* Profile ID Search Tab */}
            {activeTab === 'profile-id' && (
              <motion.div
                key="profile-id"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="backdrop-blur-lg p-12 rounded-3xl shadow-2xl border text-center"
                     style={{backgroundColor: earthToneStyles.cardBg, borderColor: earthToneStyles.borderColor}}>
                  <FaUser className="text-6xl mx-auto mb-6" style={{color: earthToneStyles.vibrantOrange}} />
                  <h3 className="text-3xl font-bold mb-4" style={{color: earthToneStyles.primary}}>
                    Search by Profile ID
                  </h3>
                  <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Enter a specific profile ID to view detailed information and compatibility analysis
                  </p>
                  
                  <div className="max-w-md mx-auto mb-8">
                    <label htmlFor="profile-id-input" className="sr-only">
                      Profile ID
                    </label>
                    <input
                      id="profile-id-input"
                      type="text"
                      value={matrimonyId}
                      onChange={(e) => setMatrimonyId(e.target.value)}
                      placeholder="Enter Profile ID (e.g., SL123456)"
                      className="w-full px-6 py-4 text-lg rounded-2xl border-2 focus:outline-none focus:ring-4 transition-all duration-200"
                      style={{
                        borderColor: earthToneStyles.borderColor,
                        backgroundColor: 'rgba(255, 255, 255, 0.9)'
                      }}
                      aria-describedby="profile-id-help"
                    />
                    <div id="profile-id-help" className="text-sm text-gray-500 mt-2">
                      Enter the unique profile ID to search for a specific member
                    </div>
                  </div>
                  
                  <button 
                    className="text-white px-12 py-4 rounded-2xl font-bold text-xl shadow-xl transition-all duration-300 hover:scale-105"
                    style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`}}
                    aria-label="Search for profile using entered ID"
                  >
                    <FaSearch className="inline mr-3" />
                    Search Profile
                  </button>
                </div>
              </motion.div>
            )}

            {/* Compatibility Analysis Tab */}
            {activeTab === 'compatibility' && (
              <motion.div
                key="compatibility"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="backdrop-blur-lg p-12 rounded-3xl shadow-2xl border"
                     style={{
                       backgroundColor: earthToneStyles.cardBg,
                       borderColor: earthToneStyles.borderColor,
                       background: `linear-gradient(135deg, rgba(255, 171, 122, 0.1) 0%, rgba(255, 242, 204, 0.9) 100%)`
                     }}>
                  <h2 className="text-4xl font-bold text-center mb-8" style={{color: earthToneStyles.primary}}>
                    Deep Compatibility Analysis
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white/70 p-8 rounded-2xl text-center shadow-lg">
                      <h3 className="text-xl font-bold mb-4" style={{color: earthToneStyles.primary}}>
                        Personality Match
                      </h3>
                      <div className="text-5xl font-bold mb-2" style={{color: earthToneStyles.vibrantOrange}}>
                        92%
                      </div>
                      <p className="text-gray-600">Exceptional compatibility in core personality traits</p>
                    </div>
                    
                    <div className="bg-white/70 p-8 rounded-2xl text-center shadow-lg">
                      <h3 className="text-xl font-bold mb-4" style={{color: earthToneStyles.primary}}>
                        Lifestyle Alignment
                      </h3>
                      <div className="text-5xl font-bold mb-2" style={{color: earthToneStyles.vibrantOrange}}>
                        88%
                      </div>
                      <p className="text-gray-600">Strong alignment in lifestyle preferences and goals</p>
                    </div>
                    
                    <div className="bg-white/70 p-8 rounded-2xl text-center shadow-lg">
                      <h3 className="text-xl font-bold mb-4" style={{color: earthToneStyles.primary}}>
                        Success Prediction
                      </h3>
                      <div className="text-5xl font-bold mb-2" style={{color: earthToneStyles.vibrantOrange}}>
                        95%
                      </div>
                      <p className="text-gray-600">Predicted long-term relationship success rate</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {/* Premium Search Tab */}
            {activeTab === 'premium' && (
              <motion.div
                key="premium"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="text-white p-12 rounded-3xl shadow-2xl text-center"
                     style={{background: `linear-gradient(135deg, ${earthToneStyles.primary}, ${earthToneStyles.vibrantOrange})`}}>
                  <FaCrown className="text-6xl mx-auto mb-6" />
                  <h2 className="text-4xl font-bold mb-4">Premium Search Features</h2>
                  <p className="text-xl opacity-90 max-w-3xl mx-auto">
                    Unlock advanced AI matching, priority visibility, and exclusive access to verified premium profiles
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white/80 p-8 rounded-2xl shadow-xl">
                    <h3 className="text-2xl font-bold mb-6" style={{color: earthToneStyles.primary}}>
                      Exclusive Premium Features
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <FaGem className="text-xl" style={{color: earthToneStyles.vibrantOrange}} />
                        <span>Priority profile visibility</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaCrown className="text-xl" style={{color: earthToneStyles.vibrantOrange}} />
                        <span>Access to premium verified profiles</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaRobot className="text-xl" style={{color: earthToneStyles.vibrantOrange}} />
                        <span>Advanced AI compatibility matching</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaVideo className="text-xl" style={{color: earthToneStyles.vibrantOrange}} />
                        <span>Video call integration</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/80 p-8 rounded-2xl shadow-xl">
                    <h3 className="text-2xl font-bold mb-6" style={{color: earthToneStyles.primary}}>
                      Success Statistics
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Match Success Rate</span>
                        <span className="font-bold text-2xl" style={{color: earthToneStyles.vibrantOrange}}>
                          96%
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Average Response Time</span>
                        <span className="font-bold text-2xl" style={{color: earthToneStyles.vibrantOrange}}>
                          2hrs
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Profile Views Increase</span>
                        <span className="font-bold text-2xl" style={{color: earthToneStyles.vibrantOrange}}>
                          5x
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Support Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="fixed bottom-8 right-8 text-white px-6 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center z-50"
            style={{background: `linear-gradient(135deg, ${earthToneStyles.vibrantOrange}, ${earthToneStyles.primary})`}}
            onClick={() => alert("Connecting to matchmaking expert...")}
            aria-label="Get expert help from matchmaking consultant"
          >
            <FaComments className="text-2xl mr-2" />
            <span className="font-bold">Expert Help</span>
          </motion.button>
        </div>
      </div>
    </>
  );
}
