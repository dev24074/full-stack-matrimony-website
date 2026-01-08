import { useEffect, useState } from "react";
import { FaHome, FaChartBar, FaUser, FaCogs, FaUserTie } from "react-icons/fa";
import { ChevronDown } from 'lucide-react';
import { Disclosure } from "@headlessui/react";
import { jwtDecode } from "jwt-decode";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { MultiSelect } from 'primereact/multiselect';
import 'primereact/resources/themes/saga-blue/theme.css'; 
import 'primereact/resources/primereact.min.css'; 
import 'primeicons/primeicons.css';
import Brokerpage from "../Brokerpage/page";
import Link from "next/link";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [formData, setFormData] = useState({
   
    Broker_Id: "",
    MobileNumber:"",
    email: "",
    mobile: "",
    choosetherelative: "",
    Gender: "Not Specified",
    Doshamname: "",
    registerNumber: "",
    feet: '',
    inches: '',
    marital_status: "",
    height: "",
    age: "",
    children_count: "",
    children_type: "",
    mother_language: "",
    physical_status: "",
    religion: "",
    cast: "",
    star: "",
    rassi: "",
    gothram: "",
    dosham: "",
    doshamname: "",
    body_type: "",
    complexion: "",
    physical_reason: "",
    date_of_birth: "",
    about_me: "",
    subcast: "",
    preferencereligion: "",
    preferencecast: "",
    preferencesubcast: "",
    preferencesatrt: "",
    preferencerassi: "",
    preferencedosham: "",
    preferencetime: "",
    PreferenceMaritalStatus: "",
    PreferencePhysicalStatus: "",
    FoodType: "",
    HomeType: "",
    Citizenship: "",
    EducationType: "",
    Occupation: "",
    PreferenceHeight: "",
    PreferenceAge: "",
    Salary: "",
    Higher_education: "",
    employee_type: "",
    employee_company_details: "",
    additionaldegree: "",
    money_type: "",
    salary_duration: "",
    country: "",
    city: "",
    workname: "",
    familystatus: "",
    familyvalue: "",
    familytype: "",
    fathername: "",
    mothername: "",
    occupation: "",
    sibling: "",
    siblingmaragedetails: "",
    image_url: "",
    contact_person_name: "",
    convenient_name: "",
    convenient_time: "",
    contact_number: "",
    street: "",
    pincode: "",
  });
  const [Rigsternumber, setRegisterNumber] = useState("");
  const [userdata, setUserdata] = useState({});
  const[userMemberid,Setmemberid]=useState("");
  const [Selecteduser, SetSelecteduser] = useState(""); 
  const [loading, setLoading] = useState(false); 
  const [editMode, setEditMode] = useState(false); 
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleEdit = (broker) => {
    setFormData({
      broker_name: broker.broker_name,
      Email: broker.Email,
      Password: broker.Password,
      MobileNumber: broker.MobileNumber,
      Broker_Id: broker.Broker_Id,
    });
    setEditMode(true);
    toggleModal();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log(editMode ? "Updating broker data:" : "Submitting form data:", formData);

      const url = editMode ? `/api/broker/${formData.Broker_Id}` : "/Admin/Api/borkerapi";
      const method = editMode ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const text = await response.text(); 
      const result = text && JSON.parse(text); 

      console.log("Server response:", result);

      if (!response.ok) {
        throw new Error(result?.message || (editMode ? "Failed to update broker details" : "Failed to add broker details"));
      }

      toast.success(editMode ? "Broker updated successfully!" : "Broker added successfully!");
      setIsModalOpen(false); 
      setFormData({ broker_name: "", Email: "", Password: "", MobileNumber: "", Broker_Id: "" }); 
      setEditMode(false); 
    } catch (error) {
      console.error("Error:", error.message);
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };


  const [isUserModalOpen, setIsUserModalOpen] = useState(false); 
  const [userEditMode, setUserEditMode] = useState(false);
  const toggleUserModal = () => {
    setIsUserModalOpen((prev) => !prev);
    if (!isUserModalOpen) {
      setFormData((prev) => ({
        ...prev,
        Broker_Id: userMemberid, // Ensure Broker_Id is set when opening the modal
      }));
    }
  };

  const handleUserInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value })); // Update formData correctly
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === "image_url" && formData[key] instanceof File) {
          formDataToSend.append(key, formData[key]);
        } 
        
        else if (formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await fetch("/Admin/Api/borkerapi/Addnewuserinbroker", {
        method: "POST",
        body: formDataToSend,
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result?.error || "Failed to submit user data");
      }

      toast.success("User added successfully!");
      toggleUserModal();
      setFormData({}); 
    } catch (error) {
      console.error("Error submitting user data:", error.message);
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUserSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });
  
      const response = await fetch("/Admin/Api/borkerapi/Addnewuserinbroker", {
        method: "POST",
        body: formDataToSend,
      });
  
      const text = await response.text();
      const result = text && JSON.parse(text);

      if (!response.ok) {
        throw new Error(result?.error || "Failed to add user");
      }
  
      toast.success("User added successfully!");
      setIsUserModalOpen(false);
      setFormData({});
    } catch (error) {
      console.error("Error adding user:", error);
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };
  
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
    const fetchData = async () => {
      try {
        if (!Rigsternumber) return;

        const response = await fetch(`/api/userDataperson?registerNumber=${Rigsternumber}`);
        const data = await response.json();


        if (response.ok && data?.Broker_Id) {
          setUserdata(data);
          Setmemberid(data.Broker_Id);
          setFormData((prevFormData) => ({
            ...prevFormData,
            Broker_Id: data.Broker_Id,
          }));
        } else {
          console.warn("Broker_Id not found in the response data");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchData();
  }, [Rigsternumber]);

  const [Getcastdetails, SetGetCastdetails] = useState([]);
  const [getSubcast, setsubcast] = useState([]);
  const [getReligion, setReligion] = useState([]);
  const [GetRassidetails, setRassidetails] = useState([]);
  const [GetNakstar, setnakksatra] = useState([]);
  const [GetGothram, setGothram] = useState([]);
  const [GetDoshamname, setDoshamname] = useState([]);
  const [Getfoodtype, setfoodtype] = useState([]);
  const [GetHometype, setHometype] = useState([]);
  const [GetEducationype, setEducationtype] = useState([]);
  const [Geroccupationtype, setoccupationtype] = useState([]);
  const [GetSalarydetails, setsalarydetails] = useState([]);
  const [Getfamilystatus, setfamilystatus] = useState([]);
  const [Getfamilyvalue, setfamilyvalue] = useState([]);
  const [getmarragestastus, setmarragestastus] = useState([]);
  const [getmotherlanguage, setmotherlanguage] = useState([]);
  const [userdetailssetup, setdatafullget] = useState([]);

  const [data, setData] = useState([]);
  const [religions, setReligions] = useState([]);
  const [filteredCasts, setFilteredCasts] = useState([]);
  const [filteredSubcasts, setFilteredSubcasts] = useState([]);

  const handleReligionChange = (e) => {
    const selectedName = e.target.value;
    setFormData((prev) => ({ ...prev, religion: selectedName, cast: "", subcast: "" }));
    setFilteredSubcasts([]);

    const casts = data.filter(item => item.ReligionName === selectedName);
    const uniqueCasts = Array.from(
      new Map(casts.map(item => [item.cast_id, item.castName]))
    ).map(([id, name]) => ({ id, name }));

    setFilteredCasts(uniqueCasts);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "cast") {
      const subcasts = data.filter(item => item.castName === value);
      const uniqueSubcasts = Array.from(
        new Map(subcasts.map(item => [item.subcast_id, item.subcastName]))
      ).map(([id, name]) => ({ id, name }));
      console.log("Subcat", uniqueSubcasts);

      setFilteredSubcasts(uniqueSubcasts);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/Admin/Api/ReligionAdd/subcatadd");
        const result = await response.json();
        const fullData = result?.data || [];
        setData(fullData);

        const uniqueReligions = Array.from(
          new Map(fullData.map((item) => [item.religion_id, item.ReligionName]))
        ).map(([id, name]) => ({ id, name }));

        setReligions(uniqueReligions);
      } catch (error) {
        console.error("Error fetching religion/cast data:", error);
      }
    };

    fetchData();
  }, []);

  const handleMultipleChange = (field, values) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [field]: values,
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/Admin/Api/menudetails");
        const result = await response.json();

        setdatafullget(result); 
        
        const cast = result?.cast?.map(item => item.castName) || [];
        const subcast = result?.subcast?.map(item => item.subcastName) || []; 
        const Religion = result?.religion?.map(item => item.ReligionName) || []; 
        const Rassi = result?.rassi?.map(item => item.Rassi) || []; 
        const Naksata = result?.nakshatras?.map(item => item.name) || []; 
        const Gothramdetails = result?.gothram?.map(item => item.Gothram) || []; 
        const Dosham = result?.doshamdatabase?.map(item => item.Doshamname) || []; 
        const foodtype = result?.foodtype?.map(item => item.FoodTypename) || []; 
        const Hometype = result?.familyvalue?.map(item => item.FamilyValue) || []; 
        const Educationdetails = result?.educationadd?.map(item => item.Education) || []; 
        const Occupation = result?.occupation?.map(item => item.OccupationName) || []; 
        const Salarydetais = result?.annualincome?.map(item => item.Amount) || []; 
        const Motherlanguage = result?.mothertongue?.map(item => item.MotherTongue) || []; 
        const marragestatusstastus = result?.marragestatus?.map(item => item.Marragestatus) || []; 
        const familystatus = result?.familystatus?.map(item => item.FamilyType) || []; 
        const familyvalue = result?.familytype?.map(item => item.FamilyType) || []; 
        setmotherlanguage(Motherlanguage);
        SetGetCastdetails(cast); 
        setsubcast(subcast);
        setmarragestastus(marragestatusstastus);
        setReligion(Religion);
        setRassidetails(Rassi);
        setnakksatra(Naksata);
        setGothram(Gothramdetails);
        setDoshamname(Dosham);
        setfoodtype(foodtype);
        setHometype(Hometype);
        setEducationtype(Educationdetails);
        setoccupationtype(Occupation);
        setsalarydetails(Salarydetais);
        setfamilystatus(familystatus);
        setfamilyvalue(familyvalue);
      } catch (error) {
        console.error("Error fetching religion/cast data:", error);
      }
    };

    fetchData();
  }, []);

   const handleFeetChange = (e) => {
    const feet = e.target.value;
    setFormData((prev) => ({
      ...prev,
      feet,
      height: `${feet || 0} feet ${prev.inches || 0} inches`, 
    }));
  };
  
  const handleInchesChange = (e) => {
    const inches = e.target.value;
    setFormData((prev) => ({
      ...prev,
      inches,
      height: `${prev.feet || 0} feet ${inches || 0} inches`, 
    }));
  };


  const menuItems = [];

  return (
    <div className="relative flex h-full w-full max-w-[20rem] flex-col rounded-xl bg-gradient-to-br from-white to-orange-50 p-4 text-gray-700 shadow-lg">
      <nav className="flex min-w-[240px] flex-col gap-2 p-2 font-sans text-base font-normal text-blue-gray-700">
     
        <Disclosure>
          {({ open }) => (
            <div className="transition-all">
              <Disclosure.Button
                className={`flex items-center w-full p-3 font-semibold text-left rounded-lg transition-all ${
                  activeTab === "dashboard"
                    ? "bg-orange-100 text-orange-700"
                    : "hover:bg-orange-100 hover:text-orange-700"
                }`}
                onClick={() => setActiveTab("dashboard")}
              >
                <div className="grid mr-4 place-items-center">
                  <FaHome className="w-5 h-5" />
                </div>
                <p className="mr-auto text-base font-normal">Dashboard</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  className={`w-4 h-4 transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </Disclosure.Button>

              <Disclosure.Panel className="ml-6 mt-3 space-y-2 rounded-lg bg-orange-50 p-2">
                <ul className="text-sm text-gray-700 font-light">
                  {menuItems.map((item) => (
                    <li
                      key={item.key}
                      className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all ${
                        activeTab === item.key
                          ? "bg-orange-100 text-orange-700"
                          : "hover:text-orange-700 hover:bg-orange-100"
                      }`}
                      onClick={() => setActiveTab(item.key)}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
        {userMemberid && userMemberid !== "null" && (
          <>
          
            <div
    className={`flex items-center w-full p-3 font-semibold text-left rounded-lg transition-all cursor-pointer ${
      activeTab === "broker"
        ? "bg-orange-100 text-orange-700"
        : "hover:bg-orange-100 hover:text-orange-700"
    }`}
    onClick={() => {
      setActiveTab("broker");
      toggleModal();
    }}
  >
    <div className="grid mr-4 place-items-center">
      <FaUserTie className="w-5 h-5" />
    </div>
    <p className="mr-auto text-base font-normal">
      Add Broker Details
    </p>
  </div>


  

       


          </>



)}


<div
          className={`flex items-center w-full p-3 font-semibold text-left rounded-lg transition-all cursor-pointer ${
            activeTab === "Add User"
              ? "bg-orange-100 text-orange-700"
              : "hover:bg-orange-100 hover:text-orange-700"
          }`}
          onClick={() => {
            setActiveTab("Add User");
            toggleUserModal();
          }}
        >
          <div className="grid mr-4 place-items-center">
            <FaUserTie className="w-5 h-5" />
          </div>
          <p className="mr-auto text-base font-normal">Add User</p>
        </div>
<div
  className={`flex items-center w-full p-3 font-semibold text-left rounded-lg transition-all cursor-pointer ${
    activeTab === "View User Mactching"
      ? "bg-orange-100 text-orange-700"
      : "hover:bg-orange-100 hover:text-orange-700"
  }`}
  onClick={() => {
    setActiveTab("View User Mactching");
  
  }}
>
    <div className="grid mr-4 place-items-center">
      <FaUserTie className="w-5 h-5" />
    </div>
    <Link href="/PaymentDetails">
    <p className="mr-auto text-base font-normal">Package</p>
    </Link>
  </div>     
      
      </nav>
      {isModalOpen && (
  
  <div className="fixed inset-0  bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    <div className="bg-white border-t-8 border-red-500 rounded-2xl shadow-2xl w-full max-w-xl p-6 sm:p-8 space-y-6">
      
      <div className="flex justify-between items-center pb-4 border-b border-orange-200">
        <h2 className="text-2xl font-semibold text-orange-600">
          {editMode ? "Edit Broker Details" : "Add Broker Details"}
        </h2>
        <button
          onClick={toggleModal}
          className="text-orange-400 hover:text-red-500 text-2xl leading-none"
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <div className="col-span-1">
            <label className="block text-sm font-medium text-orange-700 mb-1">
              Broker Name
            </label>
            <input
              type="text"
              name="broker_name"
              value={formData.broker_name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter Broker Name"
            />
          </div>
          <div className="col-span-1">
            <label className="block text-sm font-medium text-orange-700 mb-1">
              Broker Mobile Number
            </label>
            <input
              type="text"
              name="MobileNumber"
              value={formData.MobileNumber}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter  Mobile Number"
            />
          </div>
          <div className="col-span-1">
            <label className="block text-sm font-medium text-orange-700 mb-1">
              Broker Email
            </label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter  Email"
            />
          </div>
          <div className="col-span-1">
                  <label className=" text-sm font-medium text-orange-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    name="Password"
                    value={formData.Password}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
                    placeholder="Enter Password"
                  />
                </div>
        </div>
        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={toggleModal}
            className="bg-orange-100 text-orange-700 px-5 py-2 rounded-md hover:bg-orange-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}


{isUserModalOpen && (
  <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-1xl p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[90vh]">
      
      <div className="flex justify-between items-center pb-4 border-b border-orange-200">
        <h2 className="text-2xl font-semibold text-orange-600">
          {userEditMode ? "Edit Management User" : "Add Management User"}
        </h2>
        <button
          onClick={toggleUserModal}
          className="text-orange-400 hover:text-red-500 text-2xl leading-none"
        >
          &times;
        </button>
      </div>
    
      <form onSubmit={handleUserSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       
          </div>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          <div className="">
           
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-full flex flex-col items-center">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Image
                  </label>
                  <input
                    type="file"
                    name="image_url"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setFormData((prev) => ({ ...prev, image_url: file })); // Store the file directly
                      }
                    }}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="cursor-pointer bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition"
                  >
                    Choose Image
                  </label>
                  {formData.image_url && (
                    <img
                      src={URL.createObjectURL(formData.image_url)} // Use URL.createObjectURL for preview
                      alt="Preview"
                      className="mt-4 w-32 h-32 object-cover rounded-full shadow-md"
                    />
                  )}
                </div>
              
                <div hidden>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rigsternumber
                  </label>
                  <input
                    type="text"
                    name="Rigsternumber"
                    value={Selecteduser}
                    onChange={(e) => SetSelecteduser(e.target.value)} // Update state correctly
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="Enter Rigsternumber"
                  />
                </div>
             

                <div className="bg-orange-100 p-6 rounded-2xl shadow-md">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Add New User</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div>
      <label className="block text-sm font-medium text-orange-700 mb-1">Email</label>
      <input
        type="email"
        name="email"
        value={formData.email || ""}
        onChange={handleInputChange}
        required
        className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
        placeholder="Enter Email"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-orange-700 mb-1">Mobile</label>
      <input
        type="text"
        name="mobile"
        value={formData.mobile || ""}
        onChange={handleInputChange}
        required
        className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
        placeholder="Enter Mobile Number"
      />
    </div>
  
    <div>
      <label className="block text-sm font-medium text-orange-700 mb-1">Relationship</label>
      <input
        type="text"
        name="choosetherelative"
        value={formData.choosetherelative || ""}
        onChange={handleInputChange}
        required
        className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
        placeholder="Enter Relationship"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-orange-700 mb-1">Gender</label>
      <select
        name="Gender"
        value={formData.Gender || "Not Specified"}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
      >
        <option value="Not Specified">Not Specified</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    </div>
  </div>
</div>


  <div className="bg-orange-100 rounded-2xl shadow-md p-6 w-full mb-6">

  <div className="w-full mb-6">
    <label className="block text-sm font-semibold text-orange-700 mb-2 uppercase tracking-wide">
      Marital Status
    </label>
    <div className="relative">
      <select
        name="marital_status"
        value={formData.marital_status}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Marital Status</option>
        {getmarragestastus.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
        <ChevronDown className="w-5 h-5" />
      </div>
    </div>
  </div>
  {formData.marital_status &&
  formData.marital_status.toLowerCase() !== "single" && (
    <div className="grid gap-6 transition-all duration-300 ease-in-out mb-6">
      <div className="text-sm text-orange-700 font-semibold border-b border-orange-300 pb-1">
        Children Information
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Children Count</label>
          <input
            type="text"
            name="children_count"
            value={formData.children_count || ""}
            onChange={handleInputChange}
            className="w-full px-4 py-2 rounded-2xl border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="Enter number of children"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Children Type</label>
          <input
            type="text"
            name="children_type"
            value={formData.children_type || ""}
            onChange={handleInputChange}
            className="w-full px-4 py-2 rounded-2xl border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            placeholder="Type (e.g., Biological, Stepchild)"
          />
        </div>
      </div>
    </div>
)}


  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">About Me</label>
      <textarea
        name="about_me"
        value={formData.about_me || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-2xl border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none min-h-[100px]"
        placeholder="Tell us about yourself"
      ></textarea>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Convenient Name</label>
      <input
        type="text"
        name="convenient_name"
        value={formData.convenient_name || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-2xl border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Convenient Name"
      />
    </div>
  </div>
</div>

<div className="bg-orange-100 p-6 rounded-2xl shadow-md">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Basic Information</h2>

 
  <div className="flex flex-col md:flex-row md:space-x-6 space-y-4 md:space-y-0 mb-4">
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
      <input
        type="text"
        name="age"
        value={formData.age || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Age"
      />
    </div>
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
      <input
        type="date"
        name="date_of_birth"
        value={formData.date_of_birth || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
      />
    </div>
  </div>
  <div className="mb-4">
    <label className="uppercase text-xs font-bold mb-2 block" style={{ color: "black" }}>
      Height
    </label>
    <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
      <div className="w-full sm:w-1/2">
        <select
          name="feet"
          value={formData.feet}
          onChange={handleFeetChange}
          required
          className="w-full border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-sm"
        >
          <option value="" disabled>Select Feet</option>
          {[...Array(6)].map((_, i) => (
            <option key={i} value={i + 3}>{i + 3} feet</option>
          ))}
        </select>
      </div>
      <div className="w-full sm:w-1/2">
        <select
          name="inches"
          value={formData.inches}
          onChange={handleInchesChange}
          required
          className="w-full border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-sm"
        >
          <option value="" disabled>Select Inches</option>
          {[...Array(12)].map((_, i) => (
            <option key={i} value={i}>{i} inches</option>
          ))}
        </select>
      </div>
    </div>
  </div>
  <div className="flex flex-col md:flex-row md:space-x-6 space-y-4 md:space-y-0 mb-4">
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">Body Type</label>
      <input
        type="text"
        name="body_type"
        value={formData.body_type || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Body Type"
      />
    </div>
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">Complexion</label>
      <input
        type="text"
        name="complexion"
        value={formData.complexion || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Complexion"
      />
    </div>
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">Physical Reason</label>
      <input
        type="text"
        name="physical_reason"
        value={formData.physical_reason || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Physical Reason"
      />
    </div>
  </div>

  <div className="flex flex-col md:flex-row md:space-x-6 space-y-4 md:space-y-0">
    <div className="w-full">
      <label className="block text-sm font-semibold text-gray-700 mb-2 tracking-wide">Mother Language</label>
      <div className="relative">
        <select
          name="mother_language"
          value={formData.mother_language}
          onChange={handleInputChange}
          required
          className="block w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
        >
          <option value="">Select Mother Language</option>
          {getmotherlanguage.map((lang, index) => (
            <option key={index} value={lang}>
              {lang.charAt(0).toUpperCase() + lang.slice(1)}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </div>

    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">Physical Status</label>
      <input
        type="text"
        name="physical_status"
        value={formData.physical_status || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Physical Status"
      />
    </div>
  </div>
</div>




    <div className="bg-orange-100 p-6 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-orange-700 mb-6">Religion Information</h2>

      <div className="flex flex-col md:flex-row md:space-x-6 space-y-4 md:space-y-0 mb-4">
       
        <div className="w-full">
          <label
            htmlFor="religion"
            className="block text-sm font-semibold text-gray-700 mb-2 tracking-wide"
          >
            Religion
          </label>
          <div className="relative">
            <select
              id="religion"
              name="religion"
              value={formData.religion}
              onChange={(e) => {
                handleReligionChange(e);
                setFormData((prev) => ({ ...prev, cast: "", subcast: "" }));
              }}
              required
              className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
            >
              <option value="">Select Religion</option>
              {getReligion.map((lang, index) => (
                <option key={index} value={lang}>
                  {lang.charAt(0).toUpperCase() + lang.slice(1)}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>

        
        <div className="w-full">
          <label
            htmlFor="cast"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Cast
          </label>
          <div className="relative">
            <select
              id="cast"
              name="cast"
              value={formData.cast}
              onChange={(e) => {
                handleChange(e);
                setFormData((prev) => ({ ...prev, subcast: "" }));
              }}
              required
              className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
            >
              <option value="">Select Cast</option>
              {filteredCasts.map((cast, index) => (
                <option key={index} value={cast.name}>
                  {cast.name.charAt(0).toUpperCase() + cast.name.slice(1)}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Subcast */}
      <div className="w-full mb-4">
        <label
          htmlFor="subcast"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Subcast
        </label>
        <div className="relative">
          <select
            id="subcast"
            name="subcast"
            value={formData.subcast}
            onChange={handleInputChange}
            required
            disabled={filteredSubcasts.length === 0}
            className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">
              {filteredSubcasts.length > 0
                ? "Select Subcast"
                : "No Subcast Available"}
            </option>
            {filteredSubcasts.map((subcast, index) => (
              <option key={index} value={subcast.name}>
                {subcast.name.charAt(0).toUpperCase() + subcast.name.slice(1)}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>

    <div className="bg-orange-100 p-6 rounded-2xl shadow-md w-full mb-6">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Horoscope Information</h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Rassi</label>
      <select
        name="star"
        value={formData.star}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Rassi</option>
        {GetRassidetails.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Nakshatra</label>
      <select
        name="rassi"
        value={formData.rassi}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Nakshatra</option>
        {GetNakstar.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Gothra(m)</label>
      <select
        name="gothram"
        value={formData.gothram}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Gothra(m)</option>
        {GetGothram.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Dosham</label>
      <select
        name="dosham"
        value={formData.dosham}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Dosham</option>
        <option value="Yes">I Have Dosham</option>
        <option value="No">I Have No Dosham</option>
      </select>
    </div>

    {formData.dosham !== "No" && formData.dosham !== "" && (
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">Dosha(m) Details</label>
        <select
          name="doshamname"
          value={formData.doshamname}
          onChange={handleInputChange}
          required
          className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
        >
          <option value="">Select Dosham</option>
          {GetDoshamname.map((lang, index) => (
            <option key={index} value={lang}>
              {lang.charAt(0).toUpperCase() + lang.slice(1)}
            </option>
          ))}
        </select>
      </div>
    )}

  </div>
</div>
    
               
<div className="bg-orange-100 p-6 rounded-2xl shadow-md mb-6">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Preference Information</h2>

  <div className="grid md:grid-cols-2 gap-6">
     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Religion
      </label>
      <MultiSelect
        value={formData.preferencereligion}
        onChange={(e) => handleMultipleChange("preferencereligion", e.value)}
        options={getReligion.map((lang) => ({ label: lang, value: lang }))}
        optionLabel="label"
        filter
        display="chip"
        placeholder="Select Preference Religion"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Cast
      </label>
      <MultiSelect
        value={formData.preferencecast}
        onChange={(e) => handleMultipleChange("preferencecast", e.value)}
        options={Getcastdetails.map((lang) => ({ label: lang, value: lang }))}
        optionLabel="label"
        filter
        display="chip"
        placeholder="Select Preference Cast"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Subcast
      </label>
      <MultiSelect
        value={formData.preferencesubcast}
        onChange={(e) => handleMultipleChange("preferencesubcast", e.value)}
        options={getSubcast.map((lang) => ({ label: lang, value: lang }))}
        optionLabel="label"
        filter
        display="chip"
        placeholder="Select Preference Subcast"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Star
      </label>
      <MultiSelect
        value={formData.preferencesatrt}
        onChange={(e) => handleMultipleChange("preferencesatrt", e.value)}
        options={GetNakstar.map((lang) => ({ label: lang, value: lang }))}
        optionLabel="label"
        filter
        display="chip"
        placeholder="Select Preference Star"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Rassi
      </label>
      <MultiSelect
        value={formData.preferencerassi}
        onChange={(e) => handleMultipleChange("preferencerassi", e.value)}
        options={GetRassidetails.map((lang) => ({ label: lang, value: lang }))}
        optionLabel="label"
        filter
        display="chip"
        placeholder="Select Preference Rassi"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Dosham
      </label>
      <select
        name="preferencedosham"
        value={formData.preferencedosham}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Preference Dosham</option>
        {GetDoshamname.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Marital Status
      </label>
      <MultiSelect
        value={formData.PreferenceMaritalStatus}
        onChange={(e) => handleMultipleChange("PreferenceMaritalStatus", e.value)}
        options={getmarragestastus.map((status) => ({ label: status, value: status }))}
        optionLabel="label"
        filter
        display="chip"
        placeholder="Select Preference Marital Status"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
      />
    </div>
<div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preference Age
                  </label>
                  <MultiSelect
    value={formData.PreferenceAge}
    onChange={(e) => handleMultipleChange("PreferenceAge", e.value)}
    options={[...Array(33).keys()].map((age) => ({ label: `${age + 18}`, value: `${age + 18}` }))}
    optionLabel="label"
    filter
    display="chip"
    placeholder="Select Preference Age"
    className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
  />
  
                </div>
    {/* Preference Physical Status */}
    <div className="md:col-span-2">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preference Physical Status
      </label>
      <input
        type="text"
        name="PreferencePhysicalStatus"
        value={formData.PreferencePhysicalStatus || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Preference Physical Status"
      />
    </div>
  </div>

  
  
</div>

<div className="bg-orange-100 p-6 rounded-2xl shadow-md mb-6">
  {/* Education Information Section */}
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Education Information</h2>

  <div className="grid md:grid-cols-2 gap-6">
    {/* Education Type */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Education Type
      </label>
      <select
        name="EducationType"
        value={formData.EducationType}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Education Type</option>
        {GetEducationype.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Higher Education */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Higher Education
      </label>
      <select
        name="Higher_education"
        value={formData.Higher_education}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Higher Education</option>
        {GetEducationype.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Additional Degree */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Additional Degree
      </label>
      <select
        name="additionaldegree"
        value={formData.additionaldegree}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Additional Degree</option>
        {GetEducationype.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>
  </div>

  <br />



</div>

<div className="bg-orange-100 p-6 rounded-2xl shadow-md mb-6">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Employee Information</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    {/* Occupation */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
      <select
        name="Occupation"
        value={formData.Occupation || ""}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Occupation</option>
        {Geroccupationtype.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Employee Type */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Employee Type</label>
      <input
        type="text"
        name="employee_type"
        value={formData.employee_type || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Employee Type"
      />
    </div>

    {/* Money Type */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Money Type</label>
      <input
        type="text"
        name="money_type"
        value={formData.money_type || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Money Type"
      />
    </div>

    {/* Salary Duration */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Salary Duration</label>
      <select
        name="salary_duration"
        value={formData.salary_duration || ""}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Salary Duration</option>
        {GetSalarydetails.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Salary */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Salary</label>
      <select
        name="Salary"
        value={formData.Salary || ""}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Salary</option>
        {GetSalarydetails.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Employee Company Details */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Employee Company Details</label>
      <input
        type="text"
        name="employee_company_details"
        value={formData.employee_company_details || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Company Details"
      />
    </div>

    {/* Convenient Time */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Convenient Time</label>
      <input
        type="text"
        name="convenient_time"
        value={formData.convenient_time || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Convenient Time"
      />
    </div>

    {/* Contact Number */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
      <input
        type="text"
        name="contact_number"
        value={formData.contact_number || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Contact Number"
      />
    </div>

    {/* Street */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Street</label>
      <input
        type="text"
        name="street"
        value={formData.street || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Street"
      />
    </div>

    {/* Pincode */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
      <input
        type="text"
        name="pincode"
        value={formData.pincode || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Pincode"
      />
    </div>
  </div>
</div>

  
<div className="bg-orange-100 p-6 rounded-2xl shadow-md mb-6">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Family Information</h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {/* Family Status */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Family Status</label>
      <select
        name="familystatus"
        value={formData.familystatus || ""}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Status</option>
        {Getfamilystatus.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Family Type */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Family Type</label>
      <select
        name="familytype"
        value={formData.familytype || ""}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Family Type</option>
        {GetHometype.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Family Value */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Family Value</label>
      <select
        name="familyvalue"
        value={formData.familyvalue || ""}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Value</option>
        {Getfamilyvalue.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Father Name */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Father Name</label>
      <input
        type="text"
        name="fathername"
        value={formData.fathername || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Father Name"
      />
    </div>

    {/* Mother Name */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Mother Name</label>
      <input
        type="text"
        name="mothername"
        value={formData.mothername || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Mother Name"
      />
    </div>

    {/* Occupation */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
      <input
        type="text"
        name="occupation"
        value={formData.occupation || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Occupation"
      />
    </div>

    {/* Sibling */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Sibling</label>
      <input
        type="text"
        name="sibling"
        value={formData.sibling || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Sibling"
      />
    </div>

    {/* Sibling Marriage Details */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Sibling Marriage Details</label>
      <input
        type="text"
        name="siblingmaragedetails"
        value={formData.siblingmaragedetails || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Sibling Marriage Details"
      />
    </div>

    {/* Contact Person Name */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person Name</label>
      <input
        type="text"
        name="contact_person_name"
        value={formData.contact_person_name || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Contact Person Name"
      />
    </div>
  </div>
</div>


<div className="bg-orange-100 p-6 rounded-2xl shadow-md mb-6">
  <h2 className="text-2xl font-bold text-orange-700 mb-6">Personal Information</h2>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    {/* Food Type */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Food Type</label>
      <select
        name="FoodType"
        value={formData.FoodType}
        onChange={handleInputChange}
        required
        className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
      >
        <option value="">Select Food Type</option>
        {Getfoodtype.map((lang, index) => (
          <option key={index} value={lang}>
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </option>
        ))}
      </select>
    </div>

    {/* Citizenship */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Citizenship</label>
      <input
        type="text"
        name="Citizenship"
        value={formData.Citizenship || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Citizenship"
      />
    </div>

    {/* Country */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
      <input
        type="text"
        name="country"
        value={formData.country || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Country"
      />
    </div>

    {/* City */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
      <input
        type="text"
        name="city"
        value={formData.city || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter City"
      />
    </div>



  </div>
</div>




     
     

               
           
              
               
              </div>
        
            </div>
          </div>
         
        
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={toggleUserModal}
            className="bg-orange-100 text-orange-700 px-5 py-2 rounded-md hover:bg-orange-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

<ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick pauseOnFocusLoss draggable pauseOnHover />
{/* <div className="mt-4">
  <h3 className="text-lg font-semibold">Broker List</h3>
  <ul>
    {[
      { Broker_Id: "1", broker_name: "John Doe", Email: "john@example.com", Password: "1234", MobileNumber: "1234567890" },
      // Add more brokers here
    ].map((broker) => (
      <li key={broker.Broker_Id} className="flex justify-between items-center p-2 border-b">
        <span>{broker.broker_name}</span>
        <button
          onClick={() => handleEdit(broker)}
          className="text-blue-500 hover:underline"
        >
          Edit
        </button>
      </li>
    ))}
  </ul>
</div> */}

    </div>
  );
}
