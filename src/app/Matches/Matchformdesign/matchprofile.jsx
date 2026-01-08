'use client';
import { useEffect, useState, useRef } from 'react';
import { Search, SlidersHorizontal, Users, Heart, MapPin, GraduationCap, Briefcase, UserCheck, UserX, Sparkles, Moon, Sun } from 'lucide-react';
import MatchAllUser from './MatchAlluserdetails';
import EducationMatch from './Educationmatch';
import RassiMatch from './RassiMatch';
import Nearby_Match from './NearbyMatch';
import ShorlistByME from './ShortlistByME';
import BloockUsers from './BlockUserDetails';
import ProFessionMatch from './Professionmatch';
import NewlyJoin from './Newlyjoin';

const TABS = [
  { key: "All Search", label: "All Matches", icon: Users, count: 120 },
  { key: "Newly Joined", label: "New Members", icon: Sparkles, count: 8 },
  { key: "Rassi_Match", label: "Astro Match", icon: Heart, count: 15 },
  { key: "Education_Match", label: "Education", icon: GraduationCap, count: 20 },
  { key: "Profession_Preferences", label: "Profession", icon: Briefcase, count: 10 },
  { key: "Nearby Match", label: "Nearby", icon: MapPin, count: 5 },
  { key: "ShortlistByME", label: "Shortlisted", icon: UserCheck, count: 13 },
  { key: "Blocked_Users", label: "Blocked", icon: UserX, count: 2 },
];

export default function MatchProfiledetailspage() {
  const [activeTab, setActiveTab] = useState("All Search");
  const [search, setSearch] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const tabContent = {
    "All Search": <MatchAllUser search={search} />,
    "Newly Joined": <NewlyJoin search={search} />,
    "Rassi_Match": <RassiMatch search={search} />,
    "Education_Match": <EducationMatch search={search} />,
    "Profession_Preferences": <ProFessionMatch search={search} />,
    "Nearby Match": <Nearby_Match search={search} />,
    "ShortlistByME": <ShorlistByME search={search} />,
    "Blocked_Users": <BloockUsers search={search} />,
  };

  // Optional: Scroll active tab into view
  useEffect(() => {
    const activeIndex = TABS.findIndex(tab => tab.key === activeTab);
    if (scrollRef.current && scrollRef.current.children[activeIndex]) {
      scrollRef.current.children[activeIndex].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeTab]);

  return (
    <div className={`min-h-screen bg-white w-full overflow-x-hidden`}>
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between px-6 pt-8 pb-2 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500" />
          <h1 className="font-bold text-2xl">Find Your Perfect Match</h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4 w-full md:w-auto">
          <div className="relative flex-1 max-w-xl w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={`Search in ${TABS.find(tab => tab.key === activeTab)?.label || ''}...`}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-10 py-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none text-base bg-white"
            />
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-gray-400 hover:bg-orange-50 transition"
              tabIndex={-1}
              type="button"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-orange-50 transition"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            <span className="text-sm font-medium">{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <nav className="w-full bg-white px-2 md:px-6 pt-2 pb-4 border-b border-gray-100">
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide gap-2"
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none'
          }}
        >
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200
                  ${isActive
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-gray-50 text-gray-700 hover:bg-orange-100'
                  }
                  focus:outline-none font-medium text-base whitespace-nowrap`}
                style={{ minWidth: 120 }}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'text-orange-500'} />
                <span>{tab.label}</span>
                <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-semibold
                  ${isActive
                    ? 'bg-white text-orange-500'
                    : 'bg-orange-100 text-orange-500'
                  }
                `}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Tab Description and Count */}
      <div className="flex items-center gap-2 px-6 pt-4 pb-2">
        <div className="w-2 h-2 rounded-full bg-orange-500" />
        <span className="font-medium text-gray-900">{
          {
            "All Search": "Browse all available profiles",
            "Newly Joined": "Recently joined profiles",
            "Rassi_Match": "Astrologically compatible matches",
            "Education_Match": "Education-based matches",
            "Profession_Preferences": "Career-based matches",
            "Nearby Match": "Geographically close matches",
            "ShortlistByME": "Your shortlisted profiles",
            "Blocked_Users": "Blocked profiles"
          }[activeTab]
        }</span>
        <span className="ml-2 px-2 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">{TABS.find(tab => tab.key === activeTab)?.count} matches</span>
      </div>

      {/* Content */}
      <div className="p-4 max-w-4xl mx-auto">
        <div className="transition-all duration-300">
          {tabContent[activeTab]}
        </div>
      </div>

      {/* Hide scrollbars for horizontal tab nav */}
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        html, body {
          overflow-x: hidden;
          max-width: 100vw;
        }
      `}</style>
    </div>
  );
}
