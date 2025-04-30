"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { jwtDecode } from "jwt-decode";

import iameg from "../../../../Assert/weeding.png"
import age from "../../../../Assert/age.png"
import edu from "../../../../Assert/Eduction.png"
import body from "../../../../Assert/body.png"
import Birth from "../../../../Assert/birthday.png"
import eat from "../../../../Assert/eat.png"
import Languaege from "../../../../Assert/language.png"
import smoking from "../../../../Assert/smoking.png"
import dring from "../../../../Assert/alcoholism.png"
import profile from "../../../../Assert/employee.png"
import marrage from "../../../../Assert/Marrage.png"
import location from "../../../../Assert/home-address.png"
import citizenship from "../../../../Assert/ethnic.png"
import prear from "../../../../Assert/pray.png"
import castandsubcast from "../../../../Assert/audition.png"
import line from "../../../../Assert/group.png"
import doshaamdetails from "../../../../Assert/astrology.png"
import emp from "../../../../Assert/balance-scale.png"
import salary from "../../../../Assert/salary.png"
import family from "../../../../Assert/family.png"
import Link from 'next/link';
import siblings from "../../../../Assert/children.png"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { FaCrown, FaLock, FaCalendarAlt, FaPhoneAlt } from "react-icons/fa"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faBookOpenReader, faMapMarkerAlt, faUser } from "@fortawesome/free-solid-svg-icons";
import { Smartphone, IdCard, User, GraduationCap, CreditCard, CheckCircle, XCircle } from "lucide-react";
import { RiCheckDoubleLine, RiCloseLine } from "react-icons/ri";
import { HiStar, HiPhone, HiCheckCircle, HiLockClosed, HiLockOpen } from 'react-icons/hi';
import { FiPhoneCall } from 'react-icons/fi';
import { BsTelephoneFill } from 'react-icons/bs'
import { FaBan, FaEnvelope, FaGraduationCap, FaHeart, FaLockOpen, FaStar } from "react-icons/fa6";
const verificationData = [
  { label: "Mobile", verified: true, icon: <Smartphone size={24} /> },
  { label: "Govt. ID", verified: true, icon: <IdCard size={24} /> },
  { label: "Photo", verified: false, icon: <User size={24} /> },
  { label: "Education", verified: false, icon: <GraduationCap size={24} /> },
  { label: "Income", verified: false, icon: <CreditCard size={24} /> },
];

const Skeleton = ({ width, height }) => (
  <div className="animate-pulse bg-gray-300 dark:bg-gray-700 rounded" style={{ width, height }}></div>
);

const MatchProfile = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
const[useremail,setUserEmail]=useState([])
  useEffect(() => {
    if (!id) return;

    const fetchUserDetails = async () => {
      try {
        const response = await fetch(`/api/AlldetailsUser?register_number=${id}`);
        const data = await response.json();
        setUser(data.data);
      } catch (error) {
        console.error("Error fetching user details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id]);

  const[userNumber,setRegisterNumber]=useState([]);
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

  
console.log("Righternumber323",userNumber);

const[userPreferences,setUserPreferences]=useState([])
useEffect(() => {
  if (!id || !userNumber) return;

  const fetchUserDetails = async () => {
    setLoading(true);  
    try {
      const response = await fetch(
        `/api/parnermatchusers?register_number1=${userNumber}&register_number2=${id}`
      );
      const data = await response.json();
      
      if (data?.data) {
        setUserPreferences(data.data.MatchingCriteria);  
      } else {
        console.warn("No matching data found:", data);
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchUserDetails();
}, [id, userNumber]); 

const[usercastsent,setcastpreferned]=useState([])
useEffect(() => {
  if (!id || !userNumber) return;

  const fetchUserDetails = async () => {
    setLoading(true);  
    try {
      const response = await fetch(
        `/api/parnermatchusers?register_number1=${userNumber}&register_number2=${id}`
      );
      const data = await response.json();
      
      if (data?.data) {
        setcastpreferned(data.data.MatchingCriteria);  
      } else {
        console.warn("No matching data found:", data);
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchUserDetails();
}, [id, userNumber]); 


const[RassiMatxh,SetRassiMatch]=useState([])
useEffect(() => {
  if (!id || !userNumber) return;

  const fetchUserDetails = async () => {
    setLoading(true);  
    try {
      const response = await fetch(
        `/api/rassiprfenced_match?register_number1=${userNumber}&register_number2=${id}`
      );
      const data = await response.json();
      
      if (data?.data) {
        SetRassiMatch(data.data.MatchingCriteria);  
      } else {
        console.warn("No matching data found:", data);
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchUserDetails();
}, [id, userNumber]); 



const [userPackageDetails, setUserPackageDetails] = useState(null); 
const [LoginuseRDetails, setUserPackageName] = useState([]); 
const[userAccessDetails, setUserAccessDetails]=useState([]); 
useEffect(() => {
  if (!userNumber) return;

  const updateUserData = async () => {
    try {
      const requestBody = new FormData();
      requestBody.append("RegisterNumber", userNumber); 

      const response = await fetch("/api/Paymenteploymentapi", {
        method: "POST",
        body: requestBody,
      });

      const data = await response.json();
      console.log("Fetched data Package:", data);

    
      if (Array.isArray(data.selectResult) && data.selectResult.length > 0) {
        const packageInfo = data.selectResult[0]; 
        setUserPackageDetails(packageInfo);
        setUserPackageName(packageInfo.Account_Type);
        setUserAccessDetails(packageInfo.AccessUserDetails);
      } else {
        console.warn("No package data found");
        setUserPackageDetails(null);
        setUserPackageName("Free");
        setUserAccessDetails("");
      }

    } catch (error) {
      console.error("Error posting user data:", error);
    }
  };

  updateUserData();
}, [userNumber]);


const [blockedUsers, setBlockedUsers] = useState(new Set());
const [userSelected, setUserSelected] = useState(new Set());
const [visibleUsers, setVisibleUsers] = useState([]);
const [DetailsVisibleUsers, setDetailsVisibleUsers] = useState([]);

useEffect(() => {
  if (!userNumber) return;

  const fetchBlockedUsers = async () => {
    try {
      const response = await fetch(`/api/BlockedUser?blocked_user_id=${userNumber}`);
      if (!response.ok) throw new Error("Failed to fetch blocked users");

      const data = await response.json();
      setBlockedUsers(new Set((data?.data || []).map(user => user.blocked_person_user_id)));
    } catch (error) {
      console.error("Error fetching blocked users:", error);
    }
  };

  fetchBlockedUsers();
}, [userNumber]);

const blockUser = async (blockedUserId) => {
  try {
    const formData = new FormData();
    formData.append("blocked_user_id", userNumber);
    formData.append("blocked_person_user_id", blockedUserId);
    formData.append("UserStatus", "Blocked");

    const response = await fetch("/api/BlockedUser", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error("Failed to block user");
  } catch (err) {
    alert("Error: " + err.message);
  }
};

const handleSendInterest = async (selectedUserId) => {
  try {
    const formData = new FormData();
    formData.append("Selectuser_id", userNumber);
    formData.append("Selected_person_user_id", selectedUserId);
    formData.append("userSelectStatus", "True");

    const response = await fetch("/api/UserSelectstatus", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Failed to send interest");

    setUserSelected((prev) => new Set([...prev, selectedUserId]));
  } catch (error) {
    console.error("Error sending interest:", error);
    alert(error.message);
  }
};

useEffect(() => {
  if (!userNumber) return;

  const fetchInterestedUsers = async () => {
    try {
      const response = await fetch(`/api/UserSelectstatus?Selectuser_id=${userNumber}`);
      if (!response.ok) throw new Error("Failed to fetch interested users");

      const data = await response.json();
      setUserSelected(new Set((data?.data || []).map(user => user.Selected_person_user_id)));
    } catch (error) {
      console.error("Error fetching interested users:", error);
      setUserSelected(new Set());
    }
  };

  fetchInterestedUsers();
}, [userNumber]);


  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-full md:w-1/3">
            <Skeleton width="100%" height="400px" />
          </div>
          <div className="w-full md:w-2/3">
            <Skeleton width="60%" height="24px" />
            <Skeleton width="40%" height="16px" className="mt-2" />
            <Skeleton width="80%" height="16px" className="mt-2" />
          </div>
        </div>
      </div>
    );
  }


  if (!user) return <p className="text-center text-lg text-red-500"></p>;
console.log("User Prefernced Detasils11",RassiMatxh);
console.log("User Prefernced Detasils22",userPreferences);

console.log(blockedUsers, "Blocked Users:", blockedUsers);
console.log("User Selected:", userSelected);

  return (
    <>
      <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        
        <div className="w-full md:w-1/3">
  <div className="relative w-full h-[400px] overflow-hidden rounded-lg">
    {user.image_url && user.image_url.length > 1 ? (
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={10}
        slidesPerView={1}
        loop
      >
        {user.image_url.map((img, i) => (
          <SwiperSlide key={i}>
            {
                                  (LoginuseRDetails !== 'Free' || user.Account_Type === 'Free') ? (
                                    <Image
                                      className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                                      src={user.image_url?.[0] || "/default-image.jpg"}
                                      alt="User Profile"
                                      width={500}
                                      height={667}
                                    />
                                  ) : (
                                    <Image
                                      className="w-full h-auto rounded-lg object-cover aspect-[3/4] opacity-10"
                                      src={user.image_url?.[0] || "/default-image.jpg"}
                                      alt="User Profile"
                                      width={500}
                                      height={667}
                                    />
                                  )
                                }
          </SwiperSlide>
        ))}
      </Swiper>
    ) : (
       LoginuseRDetails !== 'Free' || user.Account_Type === 'Free') ? (
                               <Image
                                 className="w-full h-auto rounded-lg object-cover aspect-[3/4]"
                                 src={user.image_url?.[0] || "/default-image.jpg"}
                                 alt="User Profile"
                                 width={500}
                                 height={667}
                               />
                             ) : (
                               <Image
                                 className="w-full h-auto rounded-lg object-cover aspect-[3/4] opacity-6"
                                 src={user.image_url?.[0] || "/default-image.jpg"}
                                 alt="User Profile"
                                 width={500}
                                 height={667}
                               />
                             )
                           }
    
  </div>
</div>


        
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.convenient_name}</h1>
            <p className="text-sm text-gray-500">{user.Rigsternumber}</p>
            <ul className="list-none p-0 space-y-2">
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faUser} className="text-blue-500 bg-white p-2 rounded-full shadow" />
                {user.ubd_age} Yrs, {user.ubd_height}
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faBook} className="text-blue-500 bg-white p-2 rounded-full shadow" />
                {user.cast}
              </li>
              
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faBookOpenReader} className="text-blue-500 bg-white p-2 rounded-full shadow" />
                {user.Higher_education}, {user.employee_type}
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-blue-500 bg-white p-2 rounded-full shadow" />
                {user.ei_city}, Tamil Nadu
              </li>
            </ul>
            <br className="col-lg-6 d-none"></br>
            <br className="col-lg-6 d-none"></br>
            <br className="col-lg-6 d-none"></br>
            <br className="col-lg-6 d-none"></br>
           
            <div className="flex flex-wrap gap-3 pt-3">
  {userSelected.has(user.Rigsternumber) ? (
    <>
      <button className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700 transition">
        <FaPhoneAlt className="text-base" />
        Call Me
      </button>
      <button className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white text-sm font-medium rounded-xl hover:bg-red-700 transition">
        <FaEnvelope className="text-base" />
        Mail Me
      </button>
    </>
  ) : (
    <>
      <button
        className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-800 text-sm font-medium rounded-xl hover:bg-gray-300 transition"
        onClick={() => blockUser(user.Rigsternumber)}
      >
        <FaBan className="text-base" />
        Don’t Show
      </button>
      <button
        className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white text-sm font-medium rounded-xl hover:bg-orange-600 transition"
        onClick={() => handleSendInterest(user.Rigsternumber)}
      >
        <FaHeart className="text-base" />
        Send Interest
      </button>
    </>
  )}
</div>

          </div>
          
    
        </div>
      </div>


      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
          <div className="relative">
            <button className="absolute top-2 right-2 bg-white p-2 rounded-full text-black" onClick={() => setSelectedImage(null)}>
              ✖
            </button>
            <Image className="max-w-full max-h-screen object-contain" src={selectedImage} alt="Selected Image" width={800} height={1000} />
          </div>
        </div>
      )}

     
      <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md border border-gray-200 dark:bg-gray-800 dark:border-gray-700 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">About Me {user.convenient_name} </h2>
        <p className="mt-2 text-gray-700 dark:text-gray-300">{user.about_me}</p>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-6">Verification</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 p-4  rounded-lg mt-4">
          {verificationData.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col items-center p-4 rounded-xl shadow-md ${
                item.verified ? "bg-green-50 border border-green-300" : "bg-gray-50 border border-gray-300"
              }`}
            >
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-full shadow ${
                  item.verified ? "bg-green-200 text-orange-700" : "bg-gray-200 text-orange-600"
                }`}
              >
                {item.icon}
              </div>
              <div className="mt-3 text-sm font-medium text-gray-700">{item.label}</div>
              <div className="mt-2">
                {item.verified ? (
                  <CheckCircle size={22} className="text-green-600" />
                ) : (
                  <XCircle size={22} className="text-gray-400" />
                )}
              </div>
            </div>
          ))}
        </div>

<div>
 <div style={{ overflowX: "auto" }}>
  <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
    <tbody>

<tr>
        <td colSpan="2" style={{ fontWeight: "bold", fontSize: "18px", padding: "10px", backgroundColor: "#f1f1f1" }}>
        Personal & Lifestyle Details     </td>
      </tr>
  
       <tr>
        <td colSpan={4} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={age} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              height:"100%",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Age</span>
        </td>
        <td>{user.ubd_age} Years, 2 Months</td>
      </tr>

     
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={body} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Physique</span>
        </td>
        <td>{user.ubd_height} | {user.body_type} | {user.complexion}</td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={Languaege} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Spoken Languages</span>
        </td>
        <td>{user.mother_language} (Mother Tongue)</td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={eat} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Eating Habits</span>
        </td>
        <td>{user.mh_other}</td>
      </tr>

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={smoking} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Smoking Habits</span>
        </td>
        <td>-</td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={dring} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Drinking Habits</span>
        </td>
        <td>-</td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={profile} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Profile Created By</span>
        </td>
        <td>{user.choosetherelative} / {user.convenient_name}</td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={marrage} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Marital Status</span>
        </td>
        <td>{user.marital_status}</td>
      </tr>


   
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={location} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Lives In</span>
        </td>
        <td>{user.ci_city}, {user.ci_country}</td>
      </tr>


   
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image src={citizenship} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
          <span style={{ fontWeight: "bold" }}>Citizenship</span>
        </td>
        <td> {user.ci_country}</td>

        <td></td>
      </tr>
    </tbody>
  </table>
</div>

<br/>
{( LoginuseRDetails !== 'Free' || user.Account_Type === '') && userAccessDetails.includes("phone")?(
<div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
  
  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-b-xl text-xs font-semibold flex items-center gap-1 shadow-md">
    <HiStar className="w-4 h-4" />
    Paid membership benefits
  </div>
  <div className="flex flex-col gap-2">
    <div className="flex items-center text-gray-600 text-sm gap-4">
      <div className="flex items-center gap-1">
        <HiPhone className="w-4 h-4 text-purple-500" />
        Mobile Number{user.Account_Type}
      </div>
      <div className="flex items-center text-green-600 gap-1">
        <HiCheckCircle className="w-4 h-4" />
        Verified
      </div>
    </div>

    <div className="text-xl font-semibold tracking-wide text-gray-800">+91 {user.contact_number}</div>

    <button className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 text-sm rounded-full hover:bg-purple-200 transition font-medium">
      <FiPhoneCall className="w-4 h-4" />
      Call Now
    </button>
  </div>
  <div className="hidden md:block h-20 w-px bg-gray-200" />

<div className="flex flex-col items-start md:items-center text-center gap-2">
  <div className="flex items-center gap-2 text-sm text-gray-500">
    <FaLockOpen className="w-4 h-4 text-gray-400" />
    To call or WhatsApp her directly
  </div>
  <div className="mt-1 inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
    <HiStar className="w-4 h-4" />
    Prime Member
  </div>
</div>
</div>


):(<div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
  
  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-b-xl text-xs font-semibold flex items-center gap-1 shadow-md">
    <HiStar className="w-4 h-4" />
    Paid membership benefits
  </div>
  
  <div className="flex flex-col gap-2">
    <div className="flex items-center text-gray-600 text-sm gap-4">
      <div className="flex items-center gap-1">
        <HiPhone className="w-4 h-4 text-purple-500" />
        Mobile Number
      </div>
      <div className="flex items-center text-green-600 gap-1">
        <HiCheckCircle className="w-4 h-4" />
        Verified
      </div>
    </div>

    <div className="text-xl font-semibold tracking-wide text-gray-800">
  +91 {user.contact_number?.slice(0, 2)}*******
</div>

    <button className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 text-sm rounded-full hover:bg-purple-200 transition font-medium">
      <FiPhoneCall className="w-4 h-4" />
      Call Now
    </button>
  </div>
  <div className="hidden md:block h-20 w-px bg-gray-200" />
<div className="flex flex-col items-start md:items-center text-center gap-2">
    <div className="text-sm text-gray-500 flex items-center gap-2">
      <HiLockClosed className="w-4 h-4 text-gray-400" />
      To call or WhatsApp her directly
    </div>
    
     <Link href={`/PaymentDetails`}>
       <button className="bg-purple-700 hover:bg-purple-800 text-white text-sm px-5 py-2 rounded-full transition font-medium shadow">
      Become a paid member
    </button>
     
     </Link>
     
    
 
  </div>
</div>)}


<div style={{ overflowX: "auto" }}>
  <div>
  <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
    <tbody>

<tr>
  <td colSpan="2" style={{ fontWeight: "bold", fontSize: "18px", padding: "10px", backgroundColor: "#f1f1f1" }}>
        Religion & Professional Details        </td>
      </tr>

    <tr>
      <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={prear}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Religion</span>
        </td>

          <td>{user.religion}</td>
      </tr>

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={castandsubcast}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Caste/Subcaste</span>
        </td>
        <td>{user.subcast}</td>
      </tr>

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={line}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Gothra(m)</span>
        </td>
        <td>{user.gothram}</td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={doshaamdetails}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Dosha(m)</span>
        </td>
        <td>{user.preferencedosham} | {user.doahamname}</td>
      </tr>
</tbody>
  </table>
<br></br>

{( LoginuseRDetails !== 'Free' || user.Account_Type === '') && userAccessDetails.includes("DOB")?(

<div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
<div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-b-xl text-xs font-semibold flex items-center gap-2 shadow">
  <FaCrown className="w-4 h-4" />
  Prime Membership Person 
</div>
<div className=" items-center text-gray-700 gap-4 text-sm">

  <div className="flex items-center text-gray-700 gap-4 text-sm">
  <div className="flex items-center gap-2">
  <Image src={Birth} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              height:"100%",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
    <span className="font-medium">Date Of Birth</span>
    <span className="font-bold tracking-widest">
  {user.date_of_birth
    ? new Date(user.date_of_birth).toLocaleDateString('en-GB') 
    : '********'}
</span>
  </div>


  <div className="flex items-center gap-2">
    <span className="font-medium">Time Of Birth</span>
    <span className="font-bold tracking-widest">********</span>
  </div>
</div>
<br></br>
<div className="flex items-center text-gray-700 gap-4 text-sm">
      <div className="flex items-center gap-2">
      <Image
            src={doshaamdetails}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
        <span className="font-medium">Star</span>
        <span className="font-bold tracking-widest">{user.star}</span>
      </div>
      <div className="flex items-center gap-2">
        <FaStar className="text-yellow-400" />
        <span className="font-medium">Raasi</span>
        <span className="font-bold tracking-widest">{user.rassi}</span>
      </div>
    </div>      
</div>
<div className="hidden md:block h-16 w-px bg-gray-200" />
<div className="flex flex-col items-start md:items-center text-center gap-2">
  <div className="flex items-center text-sm text-gray-500 gap-2">
    <FaLockOpen className="text-gray-400 w-4 h-4" />
    Upgrade to view details
  </div>
  <div className="mt-1 inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
    <HiStar className="w-4 h-4" />
    Prime Member
  </div>
</div>
</div>
  ):(
    <div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-b-xl text-xs font-semibold flex items-center gap-2 shadow">
      <FaCrown className="w-4 h-4" />
      Paid Membership Benefits
    </div>
<div className=" items-center text-gray-700 gap-4 text-sm">
<div className="flex items-center text-gray-700 gap-4 text-sm">
<div className="flex items-center gap-2">
<Image src={Birth} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              height:"100%",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
  <span className="font-medium">Date Of Birth</span>
  <span className="font-bold tracking-widest">********</span>
</div>


<div className="flex items-center gap-2">
  <span className="font-medium">Time Of Birth</span>
  <span className="font-bold tracking-widest">********</span>
</div>
</div>
<br></br>
<div className="flex items-center text-gray-700 gap-4 text-sm">
    <div className="flex items-center gap-2">
      <FaStar className="text-yellow-400" />
      <span className="font-medium">Star</span>
      <span className="font-bold tracking-widest">********</span>    </div>
    <div className="flex items-center gap-2">
      <FaStar className="text-yellow-400" />
      <span className="font-medium">Raasi</span>
      <span className="font-bold tracking-widest">********</span>  
    </div>
  </div>      
</div>
 <div className="hidden md:block h-16 w-px bg-gray-200" />
    
    <div className="flex flex-col items-start md:items-center text-center gap-2">
      <div className="flex items-center text-sm text-gray-500 gap-2">
        <FaLock className="text-gray-400 w-4 h-4" />
        Upgrade to view details
      </div>
      <Link href={`/PaymentDetails`}>
           <button className="bg-purple-700 hover:bg-purple-800 text-white text-sm px-5 py-2 rounded-full transition font-medium shadow">
          Become a paid member
        </button>
         
         </Link>
    </div>
    </div>
  )}

<br></br>


      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
    <tbody>
      <tr>
        <td colSpan="2" style={{ fontWeight: "bold", fontSize: "18px", padding: "10px", backgroundColor: "#f1f1f1" }}>
          Her Professional Details
        </td>
      </tr>
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={emp}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Employment</span>
        </td>
        <td>{user.employee_type} / {user.employee_company_details}</td>
      </tr>
    
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={salary}
            alt="IconImage"
            height={70}
            width={40}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Income</span>
        </td>
        <td>{user.salary_duration}</td>
      </tr>
</tbody>
  </table>
  <br></br>

  {( LoginuseRDetails !== 'Free' || user.Account_Type === '') && userAccessDetails.includes("Education")?(
 <div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
<div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-b-xl text-xs font-semibold flex items-center gap-2 shadow">
  <FaCrown className="w-4 h-4" />
  Prime Membership Person 
</div>

<div className="flex items-center text-gray-700 gap-4 text-sm">
<div className="flex items-center gap-2">
<Image src={edu} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              height:"100%",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
<span className="font-medium">Education </span>
<span className="font-bold tracking-widest">{user.Higher_education}</span>
</div>
</div>     

<div className="hidden md:block h-16 w-px bg-gray-200" />
 
 <div className="flex flex-col items-start md:items-center text-center gap-2">
   <div className="flex items-center text-sm text-gray-500 gap-2">
     <FaLockOpen className="text-gray-400 w-4 h-4" />
     Upgrade to view details
   </div>
   <div className="mt-1 inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
    <HiStar className="w-4 h-4" />
    Prime Member
  </div>
 </div>
 </div>
  ):(
    <div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-b-xl text-xs font-semibold flex items-center gap-2 shadow">
      <FaCrown className="w-4 h-4" />
      Paid Membership Benefits
    </div>

<div className="flex items-center text-gray-700 gap-4 text-sm">
<div className="flex items-center gap-2">
<Image src={edu} alt="IconImage" height={70} width={40}   style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              height:"100%",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }} />
  <span className="font-medium">Education </span>
  <span className="font-bold tracking-widest">********</span>
</div>
</div>     

 <div className="hidden md:block h-16 w-px bg-gray-200" />
    
    <div className="flex flex-col items-start md:items-center text-center gap-2">
      <div className="flex items-center text-sm text-gray-500 gap-2">
        <FaLock className="text-gray-400 w-4 h-4" />
        Upgrade to view details
      </div>
      <Link href={`/PaymentDetails`}>
           <button className="bg-purple-700 hover:bg-purple-800 text-white text-sm px-5 py-2 rounded-full transition font-medium shadow">
          Become a paid member
        </button>
         
         </Link>
    </div>
    </div>
  )}
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
      <tbody>
      <tr>
        <td colSpan="5" style={{ fontWeight: "bold", fontSize: "18px", padding: "10px", backgroundColor: "#f1f1f1" }}>
          About Her Family
        </td>

      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={family}
            alt="IconImage"
            height={50}
            width={35}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Family Type</span>
        </td>
        <td colSpan="7" style={{ textAlign: "start", padding: "8px" }}>
          {user.familytype} - {user.familystatus}
        </td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={emp}
            alt="IconImage"
            height={50}
            width={35}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Parents Work</span>
        </td>
        <td colSpan="7" style={{ textAlign: "left", verticalAlign: "middle", padding: "8px" }}>
         {user.fi_occupation}
        </td>
      </tr>

      
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={siblings}
            alt="IconImage"
            height={50}
            width={35}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>        Brother And Sister
          </span>
        </td>
        <td colSpan="7" style={{ textAlign: "left", verticalAlign: "middle", padding: "8px" }}>
        {user.sibling} sibling(s), {user.siblingmaragedetails}(married), {user.siblingunmaragedetails}(unmarried)
        </td>
      </tr>
</tbody>
</table>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
      <tbody>
      <tr>
        <td colSpan="5" style={{ fontWeight: "bold", fontSize: "18px", padding: "10px", backgroundColor: "#f1f1f1" }}>
          Her Lifestyle
        </td>
      </tr>
      

      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={salary}
            alt="IconImage"
            height={50}
            width={35}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Hobbies</span>
        </td>
        <td colSpan="7" style={{ textAlign: "left", verticalAlign: "middle", padding: "8px" }}>
          {user.mh_creation}
        </td>
      </tr>
      
      
      <tr>
        <td style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px" }}>
          <Image
            src={salary}
            alt="IconImage"
            height={50}
            width={35}
            style={{
              borderRadius: "10px",
              border: "2px solid rgb(138, 150, 163)",
              backgroundColor: "#f8f9fa",
              padding: "4px",
              boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.2)",
            }}
          />
          <span style={{ fontWeight: "bold" }}>Hobbies Other</span>
        </td>
        <td colSpan="7" style={{ textAlign: "left", verticalAlign: "middle", padding: "8px" }}>
          {user.mh_other}
        </td>
      </tr>
    </tbody>
  </table>
</div>
</div>
</div>
<div>


<table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
    <tbody>
       
    <tr>
        <td colSpan="2" style={{ fontWeight: "bold", fontSize: "18px", padding: "10px", backgroundColor: "#f1f1f1" }}>
        {user.convenient_name}'s Partner Preferences      </td>
      </tr>
   
      </tbody>
      </table>
      
      
<div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#f5f5f5',
        padding: '10px',
        borderRadius: '8px',
      }}
    >
     <Image
        src={user.image_url[0]}
        alt="User 1"
        width={60}
        height={60}
        style={{ borderRadius: '50%' }}
      />
      <span style={{ fontSize: '14px' }}>
        You match <strong style={{ color: 'green' }}>16/21</strong> of her preferences
      </span>
      <Image
        src={user.image_url[0]}
        alt="User 1"
        width={60}
        height={60}
        style={{ borderRadius: '50%' }}
      />
    </div>

<div style={{ overflowX: "auto" }} className="mt-6">
  <table className="w-full border-collapse text-sm md:text-base">
    <thead>
      <tr className="bg-gray-100 dark:bg-gray-700">
        <th className="p-2 text-left font-bold text-gray-700 dark:text-gray-300">Preference</th>
    
        <th className="p-2 text-left font-bold text-gray-700 dark:text-gray-300">Match</th>
      </tr>
    </thead>
    <tbody>
      {[
        { label: "Preferred Groom's Age", value: user.PreferenceAge?.length > 0 ? `${user.PreferenceAge[0]} - ${user.PreferenceAge[user.PreferenceAge.length - 1]} years` : "Not specified", match: userPreferences.PreferenceAge },
        { label: "Preferred Height", value: user.PreferenceHeight?.length > 0 ? `${user.PreferenceHeight[0]} - ${user.PreferenceHeight[user.PreferenceHeight.length - 1]}` : "Not specified", match: userPreferences.PreferenceHeight },
        { label: "Preferred Marital Status", value: user.PreferenceMaritalStatus ? user.PreferenceMaritalStatus.charAt(0).toUpperCase() + user.PreferenceMaritalStatus.slice(1) : "Not specified", match: userPreferences.PreferenceMaritalStatus },
        { label: "Preferred Mother Tongue", value: user.preferencemothertongue || "Not specified", match: RassiMatxh.preferencemothertongue },
        { label: "Preferred Physical Status", value: user.PreferencePhysicalStatus || "Not specified", match: userPreferences.PreferencePhysicalStatus },
        { label: "Preferred Eating Habits", value: user.FoodType || "Not specified", match: userPreferences.FoodType },
        { label: "Preferred Smoking Habits", value: user.smoking || "Not specified", match: userPreferences.PreferenceSmoking },
        { label: "Preferred Drinking Habits", value: user.drinking || "Not specified", match: userPreferences.PreferenceDrinking },
        { label: "Preferred Religion", value: user.preferencereligion || "Not specified", match: RassiMatxh.preferencereligion },
        { label: "Preferred Caste", value: user.preferencecast || "Not specified", match: RassiMatxh.preferencecast },
        { label: "Preferred Subcaste", value: user.preferencesubcast || "Not specified", match: RassiMatxh.preferencesubcast },
        { label: "Preferred Star", value: user.preferencesatrt || "Not specified", match: RassiMatxh.preferencesatrt },
        { label: "Preferred Dosham", value: user.doahamname || "Not specified", match: RassiMatxh.preferencedosham },
        { label: "Preferred Education", value: user.EducationType || "Not specified", match: userPreferences.EducationType },
        { label: "Preferred Employment Type", value: user.p_occupation || "Not specified", match: userPreferences.Occupation },
        { label: "Preferred Annual Income", value: user.Salary?.length > 0 ? `${user.Salary[0]} to ${user.Salary[user.Salary.length - 1]}` : "Not specified", match: userPreferences.Salary },
        { label: "Preferred Country", value: user.ei_citizenship || "Not specified", match: userPreferences.Citizenship },
        { label: "Preferred Residing State", value: user.ei_city || "Not specified", match: userPreferences.ResidingState },
        { label: "Preferred Residing City", value: user.ei_city || "Not specified", match: userPreferences.ResidingCity },
      ].map((item, index) => (
        <tr key={index} className=" border-gray-200 dark:border-gray-700">
          <td className="p-2 text-gray-700 dark:text-gray-300">{item.label}</td>
         
 
                      <td className="p-2 text-center">
            {item.match ? (
              <RiCheckDoubleLine className="text-green-500 w-5 h-5" />
            ) : (
              <RiCloseLine className="text-red-500 w-5 h-5" />
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      </div>
      </div>
      
    </>
  );
};

export default MatchProfile;
