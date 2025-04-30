'use client';
import { useEffect, useState } from 'react';
import BrokerMatch from './Brokermatchdesign';
import EducationbrokerMatch from './Educationmatch';
import BockBrokerdetails from './blockBroker';
import RassiMatchRassiMatch from './Brokermatchdesign';
import Brokerselected from './Selectedbrokerusers';
import BrokerAllSearch from './AllSeachused';
import BrokerNearbymatch from './Brokernearbymatch';
import Proffestionmatch from './profeesionMatch';

export default function Brokermatch() {
  const [activeTab, setActiveTab] = useState("All Search");
return (
    <>

      <div className="overflow-x-auto whitespace-nowrap flex items-center gap-4 p-3 shadow-inner bg-gray-100 rounded-full scrollbar-hide sticky top-0 z-10">
        <button
          className={`w-48 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'All Search'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('All Search')}
        >
          All Search
        </button>
        <button 
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Newly Joined'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Newly Joined')}
        >
          Newly Joined
        </button>
        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Rassi_Match'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Rassi_Match')}
        >
          Rassi Match
        </button>
         <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Education_Match'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Education_Match')}
        >
      Education Match
        </button>

        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Profession_Preferences'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Profession_Preferences')}
        >
Profession Match
        </button>


        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Nearby Match'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Nearby Match')}
        >Nearby Match
        </button>

        
        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'ShortlistByME'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('ShortlistByME')}
        >
          shortlisted
        </button>

        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${activeTab === 'Blocked_Users'
              ? 'bg-gradient-to-r from-orange-500 to-orange-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          onClick={() => setActiveTab('Blocked_Users')}
        >
        Blocked Users
        </button>

      </div>
      {activeTab === 'All Search' ? <BrokerAllSearch /> : ""}
      {activeTab === 'Education_Match' ? <EducationbrokerMatch /> : ""}
      {activeTab === 'Rassi_Match' ? <RassiMatchRassiMatch /> : ""}
      {activeTab === 'Nearby Match' ? <BrokerNearbymatch /> : ""} 
      {activeTab === 'ShortlistByME' ? <Brokerselected /> : ""}
      {activeTab === 'Blocked_Users' ? <BockBrokerdetails /> : ""}
      {activeTab === 'Newly Joined' ? <BrokerMatch /> : ""}
      {activeTab === 'Profession_Preferences' ? <Proffestionmatch /> : ""}





    </>
  );
}
