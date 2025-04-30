'use client';

import { useEffect, useState } from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { FaLocationCrosshairs } from "react-icons/fa6";
import { Col, Row } from 'react-bootstrap';
import Link from 'next/link';
import { jwtDecode } from "jwt-decode";
import { MdCardMembership } from "react-icons/md";
import usersidenavbar from './UserSidnavbasr'
import UserSidenavbar from './UserSidnavbasr';

export default function UserProfileDesign(props) {
  const { ...validProps } = props;
  const [shortlisted, setShortlisted] = useState(false);
  const [Rigsternumber, setRegisterNumber] = useState("");
  const [userdata, setUserdata] = useState({});
  const [Usercastdetails, setUsercastdetails] = useState({});
  const[userMemberid,Setmemberid]=useState("");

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
         
        }
      } catch (error) {
        console.error("Error fetching register number:", error);
      }
    };

    fetchRegisterNumber();
  }, []);
console.log("Rigsternumber",Rigsternumber);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!Rigsternumber) return;

        const response = await fetch(`/api/userDataperson?registerNumber=${Rigsternumber}`);
        const data = await response.json();
        setUserdata(data);
        Setmemberid(data.Broker_Id)
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchData();
  }, [Rigsternumber]);
console.log("Userdata",userMemberid);

  return (
    <>
      <div {...validProps}>
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-4 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all duration-300 dark:bg-gray-800 dark:border-gray-700 hover:scale-[1.01] transform">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative w-full md:w-48 overflow-hidden rounded-xl">
              <div>
                <Link href={`/Matches/${userdata.register_number}`}>
                  <Image
                    className="w-full h-auto rounded-xl object-cover aspect-[3/4] hover:scale-105 transition-transform duration-300"
                    src={userdata.image_url?.[0] || "/default-image.jpg"}
                    alt="User Profile"
                    width={500}
                    height={667}
                  />
                </Link>
                <span className="absolute top-2 left-2 bg-yellow-500 text-xs font-semibold text-white px-2 py-1 rounded shadow">
                  NEWLY JOINED
                </span>
              </div>
              <div>
                <button
                  onClick={() => setShortlisted(!shortlisted)}
                  className="absolute top-2 right-2 bg-white text-xs font-medium px-2 py-1 rounded shadow text-gray-800 hover:bg-gray-100">
                  {shortlisted ? 'Shortlisted' : 'Shortlist'}
                </button>
              </div>
            </div>
            <div className="flex-1">
              {userMemberid !== "null" && userMemberid && (
                <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 border border-orange-300 rounded-3xl shadow-sm w-fit mb-2">
                  <MdCardMembership className="text-orange-600 text-xl" />
                  <span className="text-sm text-orange-800 font-semibold">
                    Assistant Member
                  </span>
                </div>
              )}
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {userdata.convenient_name}
              </h2>
              <p className="text-sm text-gray-500 mb-1">
                {userdata.register_number} | Last seen few hours ago
              </p>
              <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li>{userdata.age} Yrs, {Usercastdetails.height}</li>
                <li>{userdata.cast}</li>
                <li>{userdata.Higher_education}, {userdata.employee_type}</li>
                <li>{userdata.contact_city}, Tamil Nadu</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm rounded-xl">
                  Don’t Show
                </button>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm rounded-xl">
                  Skip
                </button>
                <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-xl">
                  Send Interest
                </button>
              </div>
            </div>
            <div className="flex md:flex-col items-center gap-4 md:gap-2 justify-center">
              <PhoneCall className="w-6 h-6 text-orange-500 hover:text-orange-600 cursor-pointer" />
              <MessageCircle className="w-6 h-6 text-green-500 hover:text-green-600 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
