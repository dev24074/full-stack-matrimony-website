import React, { useState } from "react";

const Mailbox = () => {
  const [activeSection, setActiveSection] = useState("received");
  const [activeFilter, setActiveFilter] = useState("all");

  // Sample data - replace with your actual data
  const profiles = [
    {
      id: 1,
      name: "Ganesh",
      age: 25,
      height: "3 feet 5 inches",
      caste: "Vaishya",
      education: "MCA, Airline",
      location: "Chennai, Tamil Nadu",
      img: "/profile1.jpg",
      tag: "NEWLY JOINED",
      status: "pending",
      type: "received"
    },
    {
      id: 2,
      name: "Kavitha",
      age: 20,
      height: "3 feet 5 inches",
      caste: "Mughal",
      education: "MBBS, Airline",
      location: "Chennai, Tamil Nadu",
      img: "/profile2.jpg",
      tag: "NEWLY JOINED",
      status: "pending",
      type: "sent"
    },
  ];

  const stats = {
    received: { all: 4, pending: 1, accepted: 0, declined: 3 },
    sent: { all: 29, pending: 26, accepted: 0, declined: 3 }
  };

  const filteredProfiles = profiles.filter(profile => {
    if (activeFilter === "all") return profile.type === activeSection;
    return profile.type === activeSection && profile.status === activeFilter;
  });

  const handleSectionChange = (section) => {
    setActiveSection(section);
    setActiveFilter("all");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 to-rose-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg rounded-r-2xl">
        <div className="p-6">
          {/* Received Section */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Received
            </h2>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => { setActiveSection("received"); setActiveFilter("all"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "received" && activeFilter === "all"
                      ? "bg-blue-100 text-blue-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>All</span>
                  <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.received.all}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveSection("received"); setActiveFilter("pending"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "received" && activeFilter === "pending"
                      ? "bg-yellow-100 text-yellow-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Pending</span>
                  <span className="bg-yellow-200 text-yellow-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.received.pending}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveSection("received"); setActiveFilter("accepted"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "received" && activeFilter === "accepted"
                      ? "bg-green-100 text-green-700 shadow-sm"
                      : "text-green-600 hover:bg-gray-50"
                  }`}
                >
                  <span>Accepted/Replied</span>
                  <span className="bg-green-200 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.received.accepted}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveSection("received"); setActiveFilter("declined"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "received" && activeFilter === "declined"
                      ? "bg-red-100 text-red-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Declined</span>
                  <span className="bg-red-200 text-red-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.received.declined}
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Sent Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Sent
            </h2>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => { setActiveSection("sent"); setActiveFilter("all"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "sent" && activeFilter === "all"
                      ? "bg-blue-100 text-blue-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>All</span>
                  <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.sent.all}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveSection("sent"); setActiveFilter("pending"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "sent" && activeFilter === "pending"
                      ? "bg-yellow-100 text-yellow-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Pending</span>
                  <span className="bg-yellow-200 text-yellow-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.sent.pending}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveSection("sent"); setActiveFilter("accepted"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "sent" && activeFilter === "accepted"
                      ? "bg-green-100 text-green-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Accepted/Replied</span>
                  <span className="bg-green-200 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.sent.accepted}
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveSection("sent"); setActiveFilter("declined"); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center ${
                    activeSection === "sent" && activeFilter === "declined"
                      ? "bg-red-100 text-red-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>Declined</span>
                  <span className="bg-red-200 text-red-600 px-2 py-1 rounded-full text-xs font-medium">
                    {stats.sent.declined}
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 capitalize mb-2">
            {activeSection} - {activeFilter === "all" ? "All Messages" : activeFilter}
          </h1>
          <p className="text-gray-600">
            {filteredProfiles.length} profile{filteredProfiles.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-white rounded-2xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl border border-gray-100"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <img
                    src={profile.img}
                    alt={profile.name}
                    className="w-20 h-24 object-cover rounded-lg shadow-md"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA4MCA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9Ijk2IiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjQwIiBjeT0iMzIiIHI9IjEyIiBmaWxsPSIjOUI5QjlCIi8+CjxwYXRoIGQ9Ik0yMCA2NEMyMCA1Ni4yNjggMjYuMjY4IDUwIDM0IDUwSDQ2QzUzLjczMiA1MCA2MCA1Ni4yNjggNjAgNjRWNzJIMjBWNjRaIiBmaWxsPSIjOUI5QjlCIi8+Cjwvc3ZnPgo=";
                    }}
                  />
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs font-bold px-2 py-0.5 rounded-full text-yellow-800 shadow-sm">
                    {profile.tag}
                  </span>
                </div>
                
                <h3 className="font-bold text-lg text-gray-800 mb-1">{profile.name}</h3>
                <p className="text-gray-600 text-sm mb-1">
                  {profile.age} Yrs, {profile.height}
                </p>
                <p className="text-gray-600 text-sm mb-1">{profile.caste}</p>
                <p className="text-gray-600 text-sm mb-1">{profile.education}</p>
                <p className="text-gray-500 text-sm mb-4">{profile.location}</p>
                
                {/* Action Buttons */}
                <div className="flex space-x-2 w-full">
                  <button className="flex-1 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                    Accept
                  </button>
                  <button className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                    Decline
                  </button>
                </div>
                <button className="w-full mt-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProfiles.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-4m-12 0H4m8 0V9" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">No profiles found</h3>
            <p className="text-gray-500">
              No profiles match your current filter. Try selecting a different category.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Mailbox;
