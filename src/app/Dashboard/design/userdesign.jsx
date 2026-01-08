'use client';

import { useEffect, useState } from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';
import { MdCardMembership } from 'react-icons/md';
import Image from 'next/image';
import Link from 'next/link';
import { jwtDecode } from 'jwt-decode';
import sackimg from '../../../Assert/sackimage.png';
import { FiEdit } from 'react-icons/fi';

export default function Brokerpage() {
  const [registerNumber, setRegisterNumber] = useState('');
  const [userdata, setUserdata] = useState({});
  const [userMemberId, setUserMemberId] = useState('');
  const [allDetails, setAllDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [shortlisted, setShortlisted] = useState(false);
  const [loadingShortlist, setLoadingShortlist] = useState(false);
  const [Broker_Id, setStoredId] = useState('');
  const [getBrokerUserDetails, setBrokerUserDetails] = useState([]);
  const [getBrokerIddetails, setBroIddetails] = useState([]);
  const [getbrokedeails, setBrokerdetails] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUserName, setSelectedUserName] = useState('');

  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        if (!token) return;

        const decodedToken = jwtDecode(token);
        const storedId = decodedToken?.userId;
        setStoredId(storedId);
        if (!storedId) return;

        const response = await fetch(`/api/auth/registerapi/?id=${storedId}`);
        const data = await response.json();
        if (response.ok && data?.Rigsternumber) {
          setRegisterNumber(data.Rigsternumber);
        }
      } catch (error) {
        console.error('Error fetching register number:', error);
      }
    };

    fetchRegisterNumber();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!registerNumber) return;
      try {
        const response = await fetch(`/api/userDataperson?registerNumber=${registerNumber}`);
        const data = await response.json();
        setUserdata(data);
        setUserMemberId(data.Broker_Id);
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchData();
  }, [registerNumber]);

  useEffect(() => {
    if (!Broker_Id) return;
    const fetchAllDetails = async () => {
      try {
        const userResponse = await fetch('/api/AlldetailsUser/SearchallUser');
        const { data: userData } = await userResponse.json();

        const brokerResponse = await fetch(`/Admin/Api/borkerapi/Addnewuserinbroker/Borokeradd?broker_id=${Broker_Id}`);
        const { data: brokerData } = await brokerResponse.json();

        const combinedData = [
          ...(Array.isArray(userData) ? userData : []),
          ...(Array.isArray(brokerData) ? brokerData : []),
        ];
        setAllDetails(combinedData);
      } catch (error) {
        console.error('Error fetching details:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllDetails();
  }, [Broker_Id]);

  useEffect(() => {
    const fetchUserByBrokerId = async () => {
      if (!Broker_Id) return;
      try {
        const response = await fetch(`/Admin/Api/borkerapi/Brokerid?broker_id=${Broker_Id}`);
        const data  = await response.json();
        if (Array.isArray(data?.users) && data.users.length > 0) {
          setBrokerUserDetails(data.users);
          setBroIddetails(data.users[0]?.Broker_Id);
        } else {
          setBrokerUserDetails([]);
        }
      } catch (error) {
        console.error('Error fetching broker users:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserByBrokerId();
  }, [Broker_Id]);

  useEffect(() => {
    const fetchbrokerloginusers = async () => {
      if (!getBrokerIddetails) return;
  
      try {
        const response = await fetch(`/Admin/Api/borkerapi/Addnewuserinbroker/Borokeradd?broker_id=${getBrokerIddetails}`);
        const data = await response.json();
        if (Array.isArray(data?.users) && data.users.length > 0) {
          setBrokerdetails(Array.from(new Set(data.users.map(user => user.Rigsternnumber))));
        } else {
          setBrokerdetails([]);
        }
      } catch (error) {
        console.error('Error fetching broker users:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
  
    fetchbrokerloginusers();
  }, [getBrokerIddetails]);

  const handleShortlist = async () => {
    setLoadingShortlist(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setShortlisted(!shortlisted);
    } catch (error) {
      console.error('Error handling shortlist:', error);
    } finally {
      setLoadingShortlist(false);
    }
  };

  const handleEditClick = (userName) => {
    setSelectedUserName(userName);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const SkeletonCard = () => (
    <div className="max-w-2xl mx-auto bg-gray-200 rounded-2xl shadow-lg p-4 border border-gray-300 animate-pulse mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-48 h-64 bg-gray-300 rounded-xl"></div>
        <div className="flex-1 space-y-4">
          <div className="h-6 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
          <div className="mt-4 flex gap-2">
            <div className="h-10 bg-gray-300 rounded w-24"></div>
            <div className="h-10 bg-gray-300 rounded w-24"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const UserCard = ({ user }) => (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-4 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all duration-300 dark:bg-gray-800 dark:border-gray-700 hover:scale-[1.01] transform mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative w-full md:w-48 overflow-hidden rounded-xl">
          <Link href={`/brokermatching/${user.register_number||user.Rigsternnumber}`} className="block w-full">
            <Image
              className="w-full h-auto rounded-xl object-cover aspect-[3/4] hover:scale-105 transition-transform duration-300"
              src={user.image_url?.[0] || sackimg}
              alt="User Profile"
              width={500}
              height={667}
            />
          </Link>
          <span className="absolute top-2 left-2 bg-yellow-500 text-xs font-semibold text-white px-2 py-1 rounded shadow">
            NEWLY JOINED
          </span>
          <button
            onClick={handleShortlist}
            className={`absolute top-2 right-2 bg-white text-xs font-medium px-2 py-1 rounded shadow text-gray-800 hover:bg-gray-100 ${
              loadingShortlist ? 'cursor-not-allowed opacity-50' : ''
            }`}
            disabled={loadingShortlist}
          >
            {loadingShortlist ? (
              <svg className="w-4 h-4 text-gray-200 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 20">
                <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z" />
                <path d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM9 13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2Zm4 .382a1 1 0 0 1-1.447.894L10 13v-2l1.553-1.276a1 1 0 0 1-1.447.894v2.764Z" />
              </svg>
            ) : shortlisted ? 'Shortlisted' : 'Shortlist'}
          </button>
        </div>

        <div className="flex-1">
          {userMemberId && userMemberId !== 'null' && (
            <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 border border-orange-300 rounded-3xl shadow-sm w-fit mb-2">
              <MdCardMembership className="text-orange-600 text-2xl" />
              <span className="text-sm text-orange-800 font-semibold">Assistant Member</span>
            </div>
          )}
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.convenient_name}</h2>
          <p className="text-sm text-gray-500 mb-1">
            {user.Rigsternnumber || user.register_number} | Last seen few hours ago
          </p>
          <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
            <li>{user.age} Yrs, {user.height}</li>
            <li>{user.cast}</li>
            <li>{user.Higher_education}, {user.employee_type}</li>
            <li>{user.contact_city||user.city}, Tamil Nadu</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={`/Matches/${user.register_number||user.Rigsternnumber}`} className="block w-full">
              <button className="px-6 py-3 bg-gradient-to-r from-orange-400 to-orange-600 text-white text-sm font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-300 ease-in-out transform hover:scale-105 shadow-xl hover:shadow-2xl">
                View Matches
              </button>
            </Link>
          </div>
        </div>
        <div className="flex md:flex-col items-center md:gap-2 justify-">
          <FiEdit className="w-6 h-6 text-orange-500 hover:text-red-600 cursor-pointer" onClick={() => handleEditClick(user.convenient_name)} />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {getBrokerIddetails && getBrokerIddetails !== 'null' ? (
        <>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard key={`skeleton-${index}`} />
              ))}
            </div>
          ) : error ? (
            <div>Error: {error}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {allDetails.map((user, index) =>
                getBrokerIddetails === user.Broker_Id && (
                  <UserCard key={`user-${index}`} user={user} />
                )
              )}
            </div>
          )}
        </>
      ) : (
        loading ? (
          <SkeletonCard />
        ) : (
          <UserCard user={userdata} />
        )
      )}
      {modalVisible && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm bg-black/30">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-lg font-bold mb-4">
              Edit {selectedUserName ? selectedUserName : "User"}
            </h2>
            <p className="text-sm text-gray-700">You are editing: {selectedUserName}</p>
            <button
              className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
