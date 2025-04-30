'use client';
import { useEffect, useState } from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Row } from 'react-bootstrap';
import MatchAllUser from './MatchAlluserdetails';
import EducationMatch from './Educationmatch';
import RassiMatch from './RassiMatch';
import Nearby_Match from './NearbyMatch';
import ShorlistByME from './ShortlistByME';
import BloockUsers from './BlockUserDetails';
import ProFessionMatch from './Professionmatch';
import NewlyJoin from './Newlyjoin';

export default function MatchProfiledetailspage() {
  const [activeTab, setActiveTab] = useState("All Search");
return (
    <>

      <div className="overflow-x-auto whitespace-nowrap flex items-center gap-4 p-3 shadow-inner bg-gray-100 rounded-full scrollbar-hide">
        <button
          className={`w-48 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'All Search'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('All Search')}
        >
          All Search
        </button>
        <button 
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Newly Joined'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Newly Joined')}
        >
          Newly Joined
        </button>
        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Rassi_Match'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Rassi_Match')}
        >
          Rassi Match
        </button>
         <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Education_Match'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Education_Match')}
        >
      Education Match
        </button>

        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Profession_Preferences'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Profession_Preferences')}
        >
Profession Match
        </button>


        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Nearby Match'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Nearby Match')}
        >Nearby Match
        </button>

        
        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'ShortlistByME'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('ShortlistByME')}
        >
          shortlisted
        </button>

        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Blocked_Users'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-orange-300 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Blocked_Users')}
        >
        Blocked Users
        </button>

      </div>
      <br/>
      {activeTab === 'All Search' ? <MatchAllUser /> : ""}
      {activeTab === 'Education_Match' ? <EducationMatch /> : ""}
      {activeTab === 'Rassi_Match' ? <RassiMatch /> : ""}
      {activeTab === 'Nearby Match' ? <Nearby_Match /> : ""}
      {activeTab === 'ShortlistByME' ? <ShorlistByME /> : ""}
      {activeTab === 'Blocked_Users' ? <BloockUsers /> : ""}
      {activeTab === 'Newly Joined' ? <NewlyJoin /> : ""}
      {activeTab === 'Profession_Preferences' ? <ProFessionMatch /> : ""}






    </>
  );
}
