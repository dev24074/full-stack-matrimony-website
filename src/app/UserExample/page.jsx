'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { jwtDecode } from "jwt-decode";

export default function MatchProfileDetailsPage() {
  const [registerNumber, setRegisterNumber] = useState("");
  const [userdata, setUserdata] = useState([]);
  const [GetGender, SetGender] = useState([]);
  const [visibleUsers, setVisibleUsers] = useState([]);
  const [blockedUsers, setBlockedUsers] = useState(new Set());
  const [activeTab, setActiveTab] = useState("All Search");
  const [userselectdesils, setUserSelected] = useState(new Set());

   useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        if (!token) return;

        const decodedToken = jwtDecode(token); 
        const storedId = decodedToken?.userId;

        if (!storedId) return;

        const response = await fetch(`/api/auth/registerapi/?id=${storedId}`);
        const data = await response.json();

        if (response.ok && data?.Rigsternumber) {
          setRegisterNumber(data.Rigsternumber);
          setGender(data.Gender);
        }
      } catch (error) {
        console.error("Error fetching register number:", error);
      }
    };

    fetchRegisterNumber();
  }, []);


  // Fetch match data
  useEffect(() => {
    if (!registerNumber) return;

    const fetchMatchData = async () => {
      try {
        const response = await fetch(`/api/matchapi?register_number=${registerNumber}`);
        if (!response.ok) throw new Error("API fetch failed");

        const data = await response.json();
        const users = Array.isArray(data) ? data : [data];

        setUserdata(users);
        setVisibleUsers(users);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchMatchData();
  }, [registerNumber]);

  // Fetch blocked users
  useEffect(() => {
    if (!registerNumber) return;

    const fetchBlockedUsers = async () => {
      try {
        const response = await fetch(`/api/BlockedUser?blocked_user_id=${registerNumber}`);
        if (!response.ok) throw new Error("Failed to fetch blocked users");

        const data = await response.json();
        setBlockedUsers(new Set((data?.data || []).map(user => user.blocked_person_user_id)));
      } catch (error) {
        console.error("Error fetching blocked users:", error);
      }
    };

    fetchBlockedUsers();
  }, [registerNumber]);

  const blockUser = async (blockedUserId) => {
    try {
      const formData = new FormData();
      formData.append("blocked_user_id", registerNumber);
      formData.append("blocked_person_user_id", blockedUserId);
      formData.append("UserStatus", "Blocked");

      const response = await fetch("/api/BlockedUser", {
        method: "POST",
        body: formData, 
      });

      if (!response.ok) throw new Error("Failed to block user");

      setVisibleUsers((prevUsers) => 
        prevUsers.map(user => 
          user.register_number === blockedUserId 
            ? { ...user, isRemoving: true } 
            : user
        )
      );

      setTimeout(() => {
        setVisibleUsers((prevUsers) =>
          prevUsers.filter(user => user.register_number !== blockedUserId)
        );
      }, 500);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleSendInterest = async (selectedUserId) => {
    try {
      const formData = new FormData();
      formData.append("Selectuser_id", registerNumber);
      formData.append("Selected_person_user_id", selectedUserId);
      formData.append("userSelectStatus", "True"); 

      const response = await fetch("/api/UserSelectstatus", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to send interest");

      // Update state to reflect that interest was sent
      setUserSelected((prev) => new Set([...prev, selectedUserId]));
    } catch (error) {
      console.error("Error sending interest:", error);
      alert(error.message);
    }
  };

  // Fetch Interested Users
  useEffect(() => {
    if (!registerNumber) return;

    const fetchInterestedUsers = async () => {
      try {
        const response = await fetch(`/api/UserSelectstatus?Selectuser_id=${registerNumber}`);
        if (!response.ok) throw new Error("Failed to fetch interested users");

        const data = await response.json();
        setUserSelected(new Set((data?.data || []).map(user => user.Selected_person_user_id)));
      } catch (error) {
        console.error("Error fetching interested users:", error);
        setUserSelected(new Set());
      }
    };

    fetchInterestedUsers();
  }, [registerNumber]);


  return (
    <div className="container mx-auto p-4">
      <AnimatePresence>
        {activeTab === 'All Search' && visibleUsers?.length > 0 ? (
          visibleUsers
            .filter(user => user.register_number !== registerNumber && !blockedUsers.has(user.register_number)&& user.gender !== GetGender)
            .map((user, index) => (
              <motion.div 
                key={index} 
                className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={user.isRemoving ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                    <Link href={`/Matches/${user.register_number}`}>
                      <Image
                        className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                        src={user.image_url?.[0] || "/default-image.jpg"}
                        alt="User Profile"
                        width={500}
                        height={667}
                      />
                    </Link>
                    <p>{user.gender}</p>
                    <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">
                      NEWLY JOINED
                    </span>
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {user.convenient_name || "No Name"}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {user.register_number} | Last seen few hours ago
                    </p>

                    <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                      <li>{user.age} Yrs, {user.height}</li>
                      <li>{user.cast}</li>
                      <li>{user.Higher_education}, {user.employee_type}</li>
                      <li>{user.contact_city}, Tamil Nadu</li>
                    </ul>

                    {user.register_number !== registerNumber ? (
                      <div className="mt-4 flex items-center space-x-2">
                        {!userselectdesils.has(user.register_number) ? (
                          <>
                            <button
                              className="px-4 py-2 bg-gray-300 text-gray-800 text-sm rounded-lg"
                              onClick={() => blockUser(user.register_number)}
                            >
                              Don't Show
                            </button>
                            <button
                              className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg"
                              onClick={() => handleSendInterest(user.register_number)}
                            >
                              Send Interest
                            </button>
                          </>
                        ) : (
                          <>
                          <button className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg">
                           Call Me
                          </button>
                           <button className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg">
                        Mail Me
                          </button>
                          </>
                          
                        )}
                      </div>
                    ) : (
                      <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg">This is You</button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
        ) : (
          <motion.p className="text-gray-500 text-center"> Loading .......</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
