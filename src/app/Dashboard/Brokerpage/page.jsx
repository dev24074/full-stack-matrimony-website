'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Image from 'next/image';  
import { MdCardMembership } from 'react-icons/md'; 
import { PhoneCall, MessageCircle } from 'lucide-react';

export default function UserList() {
  const [userDetails, setUserDetails] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 
  const [shortlisted, setShortlisted] = useState(false);
  const [useridgetdetails, setbrokeruserdetails] = useState([]);
  const [Broker_Id, setBroker_Id] = useState(null); // Add state for Broker_Id

  useEffect(() => {
    const brokerIdFromStorage = localStorage.getItem('Broker_Id');
    setBroker_Id(brokerIdFromStorage || 'defaultBrokerId'); // Set a default value if not found
  }, []);
  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        const response = await fetch('/api/AlldetailsUser/SearchallUser');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const { data } = await response.json();
        console.log("API response data:", data);
        setUserDetails(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching all users:", error);
        setError(error.message); 
      } finally {
        setLoading(false); 
      }
    };

    fetchAllUsers();
  }, []);

  useEffect(() => {
    const fetchuserborkerid = async () => {
      if (!Broker_Id) return; 
      try {
        const response = await fetch(`/Admin/Api/borkerapi/Addnewuserinbroker/Borokeradd?broker_id=${Broker_Id}`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const { data } = await response.json();
        console.log("API response data:", data);
        setbrokeruserdetails(Array.isArray(data) ? data : []);
        console.log(setbrokeruserdetails,"Users detaisl");
        
      } catch (error) {
        console.error("Error fetching all users:", error);
        setError(error.message); 
      } finally {
        setLoading(false); 
      }
    };

    fetchuserborkerid();
  }, [Broker_Id]);

  console.log("BrokerId Id Details", useridgetdetails);

  if (loading) return <div>Loading...</div>; 
  if (error) return <div>Error: {error}</div>; 
  if (userDetails.length === 0) return <div>No users found.</div>; 

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {userDetails.map((user, index) => (
          <div
          key={index}
            className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-4 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all duration-300 dark:bg-gray-800 dark:border-gray-700 hover:scale-[1.03] transform"
          >
            <div     className="flex flex-col md:flex-row gap-6">
              <div className="relative w-full md:w-48 overflow-hidden rounded-xl">
                <Link href={`/Matches/${user.register_number}`}>
                  <Image
                    className="w-full h-auto rounded-xl object-cover aspect-[3/4] hover:scale-105 transition-transform duration-300"
                    src={user.image_url?.[0] || '/default-image.jpg'}
                    alt="User Profile"
                    width={500}
                    height={667}
                  />
                </Link>
                <span className="absolute top-2 left-2 bg-yellow-500 text-xs font-semibold text-white px-2 py-1 rounded shadow">
                  NEWLY JOINED
                </span>
                <button
                  onClick={() => setShortlisted(!shortlisted)}
                  className="absolute top-2 right-2 bg-white text-xs font-medium px-2 py-1 rounded shadow text-gray-800 hover:bg-gray-100"
                >
                  {shortlisted ? 'Shortlisted' : 'Shortlist'}
                </button>
              </div>

              <div className="flex-1 space-y-4">
                {user.Broker_Id == 'null' && user.Broker_Id && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 border border-orange-300 rounded-3xl shadow-sm w-fit mb-2">
                    <MdCardMembership className="text-orange-600 text-xl" />
                    <span className="text-sm text-orange-800 font-semibold">
                      Assistant Member
                    </span>
                  </div>
                )}
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {user.convenient_name || "Unknown Name"}
                </h2>
                <p className="text-sm text-gray-500 mb-1">
                  {user.register_number} | Last seen a few hours ago
                </p>
                <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                  <li>{user.age} Yrs, {user.height}</li>
                  <li>{user.cast}</li>
                  <li>{user.Higher_education}, {user.employee_type}</li>
                  <li>{user.city||user.city}, Tamil Nadu</li>
                </ul>

                <div className="flex gap-4 justify-center md:justify-start mt-4">
                  <button
                    onClick={() => handleViewProfile(user.register_number)}
                    className="px-4 py-2 text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-md transition-all duration-300"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </>
  );
}
