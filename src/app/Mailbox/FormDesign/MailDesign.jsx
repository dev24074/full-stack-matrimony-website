import React from "react";

const profiles = [
  {
    id: 1,
    name: "Ganesh",
    age: 25,
    height: "3 feet 5 inches",
    caste: "Vaishya",
    education: "MCA, Airline",
    location: "Chennai, Tamil Nadu",
    tag: "NEWLY JOINED",
  },
  {
    id: 2,
    name: "Kavitha",
    age: 20,
    height: "3 feet 5 inches",
    caste: "Mughal",
    education: "MBBS, Airline",
    location: "Chennai, Tamil Nadu",
    tag: "NEWLY JOINED",
  },
];

export default function MatchesSection() {
  // Example click handlers with debugging
  const handleViewProfile = (id) => {
    console.log(`View Profile clicked for ID: ${id}`);
    alert(`View Profile ${id}`);
  };
  const handleUpgrade = () => {
    console.log("Upgrade Now clicked");
    alert("Upgrade Now");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-rose-50 flex flex-col items-center justify-center py-10">
      <h1 className="text-3xl font-bold text-rose-700 mb-2 text-center">Welcome to Your Matches</h1>
      <p className="text-lg text-gray-600 mb-10 text-center">
        Discover your potential life partners with our carefully curated matches
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Left: Profile List */}
        <div className="bg-white rounded-2xl shadow-lg p-6 min-h-[400px] flex flex-col">
          {/* Tabs */}
          <div className="flex space-x-2 mb-4">
            {["All", "Pending", "Accepted", "Declined"].map((tab) => (
              <button
                key={tab}
                className="flex-1 px-3 py-2 rounded-md font-medium text-sm bg-gray-100 text-gray-700 hover:bg-blue-100 transition"
                tabIndex={0}
              >
                {tab}
              </button>
            ))}
          </div>
          {/* Select */}
          <select className="mb-4 px-4 py-2 border rounded-lg">
            <option>Select Branch</option>
            <option>City 1 Branch A</option>
            <option>City 1 Branch B</option>
            <option>City 2 Branch A</option>
          </select>
          {/* Profiles */}
          <div className="space-y-3">
            {profiles.map((profile) => (
              <div
                key={profile.id}
                className="flex items-center bg-gray-50 rounded-lg shadow p-3 cursor-pointer hover:bg-gray-100 relative"
                onClick={() => handleViewProfile(profile.id)}
                tabIndex={0}
                role="button"
                aria-label={`View profile of ${profile.name}`}
              >
                <div className="mr-3">
                  <span className="bg-yellow-400 text-xs font-bold px-2 py-0.5 rounded text-yellow-900 mr-2">
                    {profile.tag}
                  </span>
                  <div className="w-10 h-10 bg-gray-300 rounded-full inline-block align-middle" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-blue-700">{profile.name}</div>
                  <div className="text-xs text-gray-500">{profile.age}, {profile.height}</div>
                  <div className="text-xs text-gray-500">{profile.caste}</div>
                  <div className="text-xs text-gray-500">{profile.education}</div>
                  <div className="text-xs text-gray-400">{profile.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Center: New Match */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-xl mb-4 flex items-center justify-center">
            <span className="text-3xl text-gray-400">+</span>
          </div>
          <h3 className="font-semibold text-lg text-gray-800 mb-2">New Match</h3>
          <p className="text-gray-500 text-center mb-6">More profiles coming soon</p>
          <button
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
            onClick={() => handleViewProfile("new")}
          >
            View Profile
          </button>
        </div>
        {/* Right: Premium Match */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-xl mb-4 flex items-center justify-center">
            <span className="text-3xl text-gray-400">▶</span>
          </div>
          <h3 className="font-semibold text-lg text-gray-800 mb-2">Premium Match</h3>
          <p className="text-gray-500 text-center mb-6">Exclusive profiles for you</p>
          <button
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
            onClick={handleUpgrade}
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}
MatchesSection.displayName = "MatchesSection";  