"use client";
import { MessageCircle, PhoneCall } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import { jwtDecode } from "jwt-decode";

const Mailbox = () => {
  const [activeTab, setActiveTab] = useState("received-all");
  const [registerNumber, setRegisterNumber] = useState("");
  const [allUsers, setAllUsers] = useState([]);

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

  useEffect(() => {
    if (!registerNumber) return;

    const fetchUserData = async () => {
      try {
        const response = await fetch(`/api/FilterAllUserDetails?register_number=${registerNumber}`);
        const data = await response.json();
        setAllUsers(data.data || []);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [registerNumber]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white p-6 shadow-lg rounded-r-lg" style={{position:'fixed'}}>
        <h2 className="text-2xl font-bold text-gray-800 mb-4"></h2>
        <ul className="space-y-3">
          {["all", "pending", "accepted", "declined"].map((status) => (
            <li
              key={`received-${status}`}
              className={`cursor-pointer block p-3 rounded-lg font-medium text-lg transition-all duration-300 ${
                activeTab === `received-${status}`
                  ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
              onClick={() => setActiveTab(`received-${status}`)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Sent</h2>
        <ul className="space-y-3">
          {["all", "pending", "accepted", "declined"].map((status) => (
            <li
              key={`sent-${status}`}
              className={`cursor-pointer block p-3 rounded-lg font-medium text-lg transition-all duration-300 ${
                activeTab === `sent-${status}`
                  ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
              onClick={() => setActiveTab(`sent-${status}`)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </li>
          ))}
        </ul>
      </aside>

      <main className="flex-1 p-8 bg-white shadow-xl rounded-lg mx-6">
      
          {activeTab.startsWith("received") && activeTab === "received-all" ? (
            allUsers.length > 0 ? (
              allUsers.map((user, index) => (

                <div
                key={index}
                className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                    {user.image_url ? (
                 <Link href={`/Matches/${user.register_number}`}>
  
                      <Image
                        className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                        src={user.image_url?.[0] || "/default-image.jpg"}
                        alt="User Profile"
                        width={500}
                        height={667}
                      />
                      </Link>
                    ) : (
                      <Skeleton height={200} width={150} />
                    )}
                    <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">
                      NEWLY JOINED
                    </span>
  
                    
  
                  </div>
                  <div className="flex-1">
                    <Row>
                      <Col>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {user.convenient_name || <Skeleton width={120} />}
                        </h2>
                        <p className="text-sm text-gray-500">
                          {user.Rigsternumber
                            ? `${user.Rigsternumber} | Last seen few hours ago`
                            : <Skeleton width={180} />}
                        </p>
                        <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                          {user.ubd_age ? (
                            <>
                              <li>
                                {user.ubd_age} Yrs, {user.ubd_height}
                              </li>
                              <li>{user.cast}</li>
                              <li>
                                {user.Higher_education},{user.employee_type}
                              </li>
                              
                              <li>
                                {user.ei_city}, Tamil Nadu
                              </li>
                            </>
                          ) : (
                            <>
                              <Skeleton width={180} />
                              <Skeleton width={100} />
                              <Skeleton width={150} />
                              <Skeleton width={130} />
                            </>
                          )}
                        </ul>
                      </Col>
                    </Row>
                  </div>
  
                  <div className="flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-2">
                    <PhoneCall className="w-6 h-6 text-orange-500 cursor-pointer" />
                    <MessageCircle className="w-6 h-6 text-green-500 cursor-pointer" />
                  </div>
                </div>
              </div>
               
              ))
            ) : (
              <p> Loading .......</p>
            )
          ) : (
          <p></p>
          )}
      {activeTab.startsWith("received") && activeTab === "received-pending" ? (
            allUsers.length > 0 ? (
              allUsers.map((user, index) => (
         <div key={index} className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                    {user.image_url ? (
                                          <Link href={`/Matches/${user.register_number}`}>
  
                      <Image
                        className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                        src={user.image_url?.[0] || "/default-image.jpg"}
                        alt="User Profile"
                        width={500}
                        height={667}
                      />
                      </Link>
                    ) : (
                      <Skeleton height={200} width={150} />
                    )}
                    <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">
                      NEWLY JOINED
                    </span>
  
                    
  
                  </div>
                  <div className="flex-1">
                    <Row>
                      <Col>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {user.convenient_name || <Skeleton width={120} />}
                        </h2>
                        <p className="text-sm text-gray-500">
                          {user.Rigsternumber
                            ? `${user.Rigsternumber} | Last seen few hours ago`
                            : <Skeleton width={180} />}
                        </p>
                        <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                          {user.ubd_age ? (
                            <>
                              <li>
                                {user.ubd_age} Yrs, {user.ubd_height}
                              </li>
                              <li>{user.cast}</li>
                              <li>
                                {user.Higher_education},{user.employee_type}
                              </li>
                              
                              <li>
                                {user.ei_city}, Tamil Nadu
                              </li>
                            </>
                          ) : (
                            <>
                              <Skeleton width={180} />
                              <Skeleton width={100} />
                              <Skeleton width={150} />
                              <Skeleton width={130} />
                            </>
                          )}
                        </ul>
                      </Col>
                    </Row>
                  </div>
  
                  <div className="flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-2">
                    <PhoneCall className="w-6 h-6 text-orange-500 cursor-pointer" />
                    <MessageCircle className="w-6 h-6 text-green-500 cursor-pointer" />
                  </div>
                </div>
              </div>
               
              ))
            ) : (
              <p> Loading .......</p>
            )
          ) : (
           <p></p>
          )}


{activeTab.startsWith("received") && activeTab === "received-accepted" ? (
            allUsers.length > 0 ? (
              allUsers.map((user, index) => (
         <div key={index} className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                    {user.image_url ? (
                                          <Link href={`/Matches/${user.register_number}`}>
  
                      <Image
                        className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                        src={user.image_url?.[0] || "/default-image.jpg"}
                        alt="User Profile"
                        width={500}
                        height={667}
                      />
                      </Link>
                    ) : (
                      <Skeleton height={200} width={150} />
                    )}
                    <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">
                      NEWLY JOINED
                    </span>
  
                    
  
                  </div>
                  <div className="flex-1">
                    <Row>
                      <Col>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {user.convenient_name || <Skeleton width={120} />}
                        </h2>
                        <p className="text-sm text-gray-500">
                          {user.Rigsternumber
                            ? `${user.Rigsternumber} | Last seen few hours ago`
                            : <Skeleton width={180} />}
                        </p>
                        <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                          {user.ubd_age ? (
                            <>
                              <li>
                                {user.ubd_age} Yrs, {user.ubd_height}
                              </li>
                              <li>{user.cast}</li>
                              <li>
                                {user.Higher_education},{user.employee_type}
                              </li>
                              
                              <li>
                                {user.ei_city}, Tamil Nadu
                              </li>
                            </>
                          ) : (
                            <>
                              <Skeleton width={180} />
                              <Skeleton width={100} />
                              <Skeleton width={150} />
                              <Skeleton width={130} />
                            </>
                          )}
                        </ul>
                      </Col>
                    </Row>
                  </div>
  
                  <div className="flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-2">
                    <PhoneCall className="w-6 h-6 text-orange-500 cursor-pointer" />
                    <MessageCircle className="w-6 h-6 text-green-500 cursor-pointer" />
                  </div>
                </div>
              </div>
               
              ))
            ) : (
              <p> Loading .......</p>
            )
          ) : (
           <p></p>
          )}


{activeTab.startsWith("received") && activeTab === "received-declined" ? (
            allUsers.length > 0 ? (
              allUsers.map((user, index) => (
         <div key={index} className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mb-4"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full md:w-48 overflow-hidden rounded-lg">
                    {user.image_url ? (
                                          <Link href={`/Matches/${user.register_number}`}>
  
                      <Image
                        className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                        src={user.image_url?.[0] || "/default-image.jpg"}
                        alt="User Profile"
                        width={500}
                        height={667}
                      />
                      </Link>
                    ) : (
                      <Skeleton height={200} width={150} />
                    )}
                    <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">
                      NEWLY JOINED
                    </span>
  
                    
  
                  </div>
                  <div className="flex-1">
                    <Row>
                      <Col>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {user.convenient_name || <Skeleton width={120} />}
                        </h2>
                        <p className="text-sm text-gray-500">
                          {user.Rigsternumber
                            ? `${user.Rigsternumber} | Last seen few hours ago`
                            : <Skeleton width={180} />}
                        </p>
                        <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                          {user.ubd_age ? (
                            <>
                              <li>
                                {user.ubd_age} Yrs, {user.ubd_height}
                              </li>
                              <li>{user.cast}</li>
                              <li>
                                {user.Higher_education},{user.employee_type}
                              </li>
                              
                              <li>
                                {user.ei_city}, Tamil Nadu
                              </li>
                            </>
                          ) : (
                            <>
                              <Skeleton width={180} />
                              <Skeleton width={100} />
                              <Skeleton width={150} />
                              <Skeleton width={130} />
                            </>
                          )}
                        </ul>
                      </Col>
                    </Row>
                  </div>
  
                  <div className="flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-2">
                    <PhoneCall className="w-6 h-6 text-orange-500 cursor-pointer" />
                    <MessageCircle className="w-6 h-6 text-green-500 cursor-pointer" />
                  </div>
                </div>
              </div>
               
              ))
            ) : (
              <p>Loading .......</p>
            )
          ) : (
           <p></p>
          )}
      </main>
    </div>
  );
};

export default Mailbox;
