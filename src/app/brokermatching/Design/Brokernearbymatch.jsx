import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Col, Container, Row } from 'react-bootstrap';
import Select from "react-select";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from 'react-toastify';
import Skeleton from '@mui/material/Skeleton'; 
import { FaBan, FaEnvelope, FaHeart } from 'react-icons/fa6';
import { FaPhoneAlt } from 'react-icons/fa';
import { jwtDecode } from "jwt-decode";

export default function BrokerNearbymatch() {
    const[Getthelocation,SetDetailsLocation]=useState([]);
  const [registerNumber, setRegisterNumber] = useState("");
  const [userdata, setUserdata] = useState([]);
  const [GetUserseconddetails, SetUserDetails] = useState([]);
  const [GetGender, SetGender] = useState([]);
  const [visibleUsers, setVisibleUsers] = useState([]);
  const [getvisibleUsers,DetailsVisibleUsers] = useState([]);
  const [blockedUsers, setBlockedUsers] = useState(new Set());
  const [activeTab, setActiveTab] = useState("Nearby Match");
  const [userselectdesils, setUserSelected] = useState(new Set());
  const [ageFilter, setAgeFilter] = useState({ min: 18, max: 60 });
  const [hightFilter, sethightFilter] = useState({ min: "3 feet 5 inches", max: "8 feet 8 inches" });
  const [maritalStatusFilter, setMaritalStatusFilter] = useState(""); 
  const [GetProfielcrete, setprofilecrete] = useState(""); 
  const [GetPhysicalstatus, SetPhysicalstatus] = useState(false);
  const [Getmotherlanguage, setMotherlanguage] = useState("");
  const [Getreligiondetails, setreligiondetails] = useState("");
  const [GetCastDetails, SetcastDetails] = useState("");
  const [GetsubCastDetails, SetsubcastDetails] = useState("");
  const [GetrassiDetails, SetrassiDetails] = useState("");
  const [GetnakstasrDetails, SetnakstraDetails] = useState("");
  const [GetdohamDetails, SetdoshamDetails] = useState("");
  const [GetOccupationDetails, SetOcuupationDetails] = useState("");
  const [GetsalaryDetails, SetsalaryDetails] = useState("");
  const [Countryget, setCountry] = useState("");
  const [Cirtysensipyget, setcititysenshpCountry] = useState("");
  const [GetHometype, sethometypeCountry] = useState("");
  const [GetFamilyvalue, SetFamilyDetails] = useState("");
  const [GetFamilyDetails, SetFamilydetails] = useState("");

  const [Getdatafullget, setdatafullget] = useState("");
  const [Getmarragestatusdetails, getmarragestatusdetaills] = useState([]);
  const [Getmotherlanguafeoption, Setmotherlanguaeg] = useState([]);
  const [GetRaasiMenu, SetRaasimenu] = useState([]);
  const [GetNakkstaraMenu, SetNakkstramenu] = useState([]);
  const [Getcastdetails, Setcastdetails] = useState([]);
  const [GetReligiondetails, setreligionsmenu] = useState([]);
  const [GetSubcastmenu, SetSubcastmenu] = useState([]);
  const [GetdoshamMenu, SetDoshamMenu] = useState([]);
  const [GetAnnualIncome, SetAnnualInacome] = useState([]);
  const [GetFamilyvalueMenu, SetFamilyvalueMenu] = useState([]);
  const [GetFamilystatusMenu, SetFamilystatusMenu] = useState([]);
  const [GetFamilytypeMenu, SetFamilytypeMenu] = useState([]);
  const [GetProfesiondetailsmenu, SetProfessiondetailsmenu] = useState([]);
 
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  const handleCloseModal = () => {
    setShowImageModal(false);
    setSelectedImage("");
  };
 
  const professionOptions  = GetProfesiondetailsmenu  .map(option => ({
    value: option,
    label: option,
  }));

  const foodTypes = [
    { name: 'Vegetarian', code: 'veg' },
    { name: 'Non-Vegetarian', code: 'non-veg' },
    { name: 'Vegan', code: 'vegan' },
    { name: 'Eggetarian', code: 'eggetarian' }
  ];

  const hometype = GetFamilytypeMenu.map(option => ({
    value: option,
    label: option,
  }));

  const countries = [
    { value: "", label: "Any" },
    { value: "IN", label: "India" },
    { value: "US", label: "United States of America" },
    { value: "AE", label: "United Arab Emirates" },
    { value: "MY", label: "Malaysia" },
    { value: "GB", label: "United Kingdom" },
    { value: "AU", label: "Australia" },
    { value: "SA", label: "Saudi Arabia" },
    { value: "CA", label: "Canada" },
    { value: "SG", label: "Singapore" },
    { value: "KW", label: "Kuwait" },
    { value: "AF", label: "Afghanistan" },
    { value: "AL", label: "Albania" },
    { value: "DZ", label: "Algeria" },
    { value: "AS", label: "American Samoa" },
    { value: "AD", label: "Andorra" },
    { value: "AO", label: "Angola" },
    { value: "AI", label: "Anguilla" }
  ];
   const incomeRanges = GetAnnualIncome.map(option => ({
    value: option,
    label: option,
  }));
  const [userPackageDetails, setUserPackageDetails] = useState(null); 
  const [LoginuseRDetails, setUserPackageName] = useState([]); 
  const[userAccessDetails, setUserAccessDetails]=useState([]); 
  useEffect(() => {
    if (!registerNumber) return;
  
    const updateUserData = async () => {
      try {
        const requestBody = new FormData();
        requestBody.append("RegisterNumber", registerNumber); 
  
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
  }, [registerNumber]);
  

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      borderColor: state.isFocused ? "#4CAF50" : "#D1D5DB",
      boxShadow: state.isFocused ? "0 0 5px rgba(76, 175, 80, 0.5)" : "none",
      "&:hover": { borderColor: "#4CAF50" },
      padding: "10px",
      borderRadius: "12px",
      transition: "all 0.3s ease",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
      marginTop: "5px",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected ? "#4CAF50" : state.isFocused ? "#E8F5E9" : "#fff",
      color: state.isSelected ? "white" : "#333",
      padding: "12px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: state.isSelected ? "600" : "400",
      "&:hover": {
        backgroundColor: "#E8F5E9",
        color: "#333",
      },
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#E8F5E9",
      borderRadius: "6px",
      padding: "6px 10px",
      fontSize: "14px",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "#333",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "red",
      "&:hover": {
        backgroundColor: "red",
        color: "white",
      },
    }),
  };
  
 

  const castOptions = Getcastdetails.map(option => ({
    value: option,
    label: option,
  }));



  const subcast = GetSubcastmenu.map(option => ({
    value: option,
    label: option,
  }));

  const formnakstardetails = GetNakkstaraMenu.map(option => ({
    value: option,
    label: option,
  }));

  const formrassidetails = GetRaasiMenu.map(option => ({
    value: option,
    label: option,
  }));

  const formndoshamdetails = GetdoshamMenu.map(option => ({
    value: option,
    label: option,
  }));

  const Family_values = GetFamilyvalueMenu.map(option => ({
    value: option,
    label: option,
  }));

  const Family_status = GetFamilystatusMenu.map(option => ({
    value: option,
    label: option,
  }));

  
  useEffect(() => {
    const pathParts = window.location.pathname.split('/');
    const lastPart = pathParts[pathParts.length - 1];
    setRegisterNumber(lastPart);
    console.log("Last part of the URL:", lastPart);
  }, []);
console.log("User Register Number:", registerNumber);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch("/Admin/Api/menudetails");
      const result = await response.json();
      const cast = result?.rassi?.map(item => item.Rassi) || [];
      const Marragestatus = result?.marragestatus?.map(item => item.Marragestatus) || [];
      const MotherLanguage = result?.mothertongue?.map(item => item.MotherTongue) || [];
      const Religiion = result?.religion?.map(item => item.ReligionName) || [];
      const subcast = result?.subcast?.map(item => item.subcastName) || [];
      const Rassi = result?.rassi?.map(item => item.Rassi) || [];
      const Nakkstara = result?.nakshatras?.map(item => item.name) || [];
      const dosham = result?.doshamdatabase?.map(item => item.Doshamname) || [];
      
      const Occupation = result?.occupation?.map(item => item.OccupationName) || [];
      
      const AnnualInacome = result?.annualincome?.map(item => item.Amount) || [];
      
      const Familyvalue = result?.familystatus  ?.map(item => item.FamilyType) || [];
      
      const Familystatus = result?.familyvalue?.map(item => item.FamilyValue) || [];
      
      const Familytype = result?.familytype?.map(item => item.FamilyType) || [];
      console.log("Fetched cast data:", cast);
      getmarragestatusdetaills(Marragestatus);
      Setcastdetails(cast);
      SetRaasimenu(Rassi);
      SetNakkstramenu(Nakkstara);
      Setmotherlanguaeg(MotherLanguage);
      setreligionsmenu(Religiion);
      SetSubcastmenu(subcast);
      SetDoshamMenu(dosham)
      SetFamilyvalueMenu(Familyvalue);
      SetFamilystatusMenu(Familystatus);
      SetAnnualInacome(AnnualInacome);
      SetFamilytypeMenu(Familytype);
      setdatafullget(result); 
      SetProfessiondetailsmenu(Occupation);
    } catch (error) {
      console.error("Error fetching religion/cast data:", error);
    }
  };

  fetchData();
}, []);


useEffect(() => {
  if (!registerNumber) return;

  const fetchgender = async () => {
    try {
      const response = await fetch(`/api/defiiden?registernumber=${registerNumber}`);
      if (!response.ok) throw new Error("API fetch failed");

      const data = await response.json();
      console.log("Gender",data.gender);
      
      SetGender(data.gender);

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  fetchgender();
}, [registerNumber]);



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



  useEffect(() => {
    if (!registerNumber) return;

    const FilterMatch = async () => {
      try {
        const response = await fetch(`/api/FilterAllUserDetails?register_number=${registerNumber}`);
        if (!response.ok) throw new Error("API fetch failed");

        const data = await response.json();
DetailsVisibleUsers(data.data)
        SetUserDetails(data.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    FilterMatch();
  }, [registerNumber]);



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
      DetailsVisibleUsers((prevUsers) =>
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
      setTimeout(() => {
        DetailsVisibleUsers((prevUsers) =>
          prevUsers.filter(user => user.register_number !== blockedUserId)
        );
      }, 500);

      toast.success("User successfully blocked!");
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

      setUserSelected((prev) => new Set([...prev, selectedUserId]));
    } catch (error) {
      console.error("Error sending interest:", error);
      alert(error.message);
    }
  };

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


  const convertHeightToInches = (heightStr) => {
    const heightParts = heightStr.split(" ");
    let totalInches = 0;
    if (heightParts.length === 4) {
      const feet = parseInt(heightParts[0], 10);
      const inches = parseInt(heightParts[2], 10);
      totalInches = feet * 12 + inches;
    }
    return totalInches;
  };

  const handleAgeFilterChange = (e) => {
    const { name, value } = e.target;
    setAgeFilter((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlehightFilterChange = (e) => {
    const { name, value } = e.target;
    sethightFilter((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSelectChange = (setter) => (selectedOptions) => {
    setter(selectedOptions);
  };
  
  const handleInputChange = (setter) => (e) => {
    setter(e.target.value);
  };
  
  const handleMaritalStatusChange = handleInputChange(setMaritalStatusFilter);
  const handlethecreteprofession = handleInputChange(setprofilecrete);
  const handlephysicalstatus = handleInputChange(SetPhysicalstatus);
  const handlemontherlanguage = handleInputChange(setMotherlanguage);
  const handleReligiondetails = handleInputChange(setreligiondetails);
  const handlecastdetails = handleSelectChange(SetcastDetails);
  const handlesubcastdetails = handleSelectChange(SetsubcastDetails);
  const handlerassidetails = handleSelectChange(SetrassiDetails);
  const handlenakstardetails = handleSelectChange(SetnakstraDetails);
  const handledoshamdetails = handleSelectChange(SetdoshamDetails);
  const handleocupationdetails = handleSelectChange(SetOcuupationDetails);
  const handlSalarydetails = handleSelectChange(SetsalaryDetails);
  const handlcountrydetails = handleSelectChange(setCountry);
  const handlcitizenshipdetails = handleSelectChange(setcititysenshpCountry);
  const handHometypedetails = handleSelectChange(sethometypeCountry);
  const handFamilystasusdetails = handleSelectChange(SetFamilyDetails);
  const handFamiltvaliuetypedetails = handleSelectChange(SetFamilydetails);


  useEffect(() => {
    if (!registerNumber) return; 
  
    const fetchMatchData = async () => {
      try {
        const response = await fetch(`/api/Locationmatchapi?register_number=${registerNumber}`);
        const data = await response.json();
          if (Array.isArray(data.matchedUsers)) {
          const matchedRegisterNumbers = data.matchedUsers.map(user => user.register_number);
          SetDetailsLocation(matchedRegisterNumbers);
        } else {
          console.log("No matched users found in response");
          SetDetailsLocation([]);
        }
  
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
  
    fetchMatchData();
  }, [registerNumber]);

  
  const FilterInput = ({ label, id, name, type = "text", value, onChange, options }) => (
    <div className="flex-1">
      <label htmlFor={id} className="block text-sm font-semibold text-orange-600 mb-1">{label}</label>
      {type === "select" ? (
        <select
          id={id}
          value={value}
          onChange={onChange}
          className="border border-orange-300 rounded-lg p-2 w-full bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Select {label}</option>
          {options?.map((option, index) => (
            <option key={index} value={option.value || option}>
              {option.label || option.charAt(0).toUpperCase() + option.slice(1)}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          className="border border-orange-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      )}
    </div>
  );
  
  const FilterSelect = ({ label, value, onChange, options }) => (
    <div className="mt-4">
      <label className="block text-sm font-semibold text-orange-600 mb-1">{label}</label>
      <Select
        options={options}
        isMulti
        value={value}
        onChange={onChange}
        placeholder={`Select ${label}`}
        className="w-full"
        styles={selectStyles}
      />
    </div>
  );



  return (
    <>
      <Container>
        <Row className="flex flex-col md:flex-row">
         <Col
  className="md:w-5/12 w-full"
  style={{
    position: "sticky",
    top: 10,
    maxHeight: "100vh",
    overflowY: "auto",
  }}
>
  <aside className="p-6 bg-gradient-to-b from-white to-orange-50 rounded-lg shadow-lg">
    <div className="max-w-4xl mx-auto">
     
      <h2 className="text-2xl font-bold text-orange-600 mb-4 border-b-2 border-orange-300 pb-2">Filter Basic Details</h2>

      <div className="grid grid-cols-2 gap-6">
        <FilterInput label="Min Age" id="minAge" name="min" type="number" value={ageFilter.min} onChange={handleAgeFilterChange} />
        <FilterInput label="Max Age" id="maxAge" name="max" type="number" value={ageFilter.max} onChange={handleAgeFilterChange} />
         <FilterInput
          label="Min Height"
          id="minHeight"
          name="min"
          type="select"
          value={hightFilter.min}
          onChange={handlehightFilterChange}
          options={[
            { value: "3 feet 5 inches", label: "3 feet 5 inches" },
            { value: "4 feet 0 inches", label: "4 feet 0 inches" },
            { value: "4 feet 5 inches", label: "4 feet 5 inches" },
            { value: "5 feet 0 inches", label: "5 feet 0 inches" },
            { value: "5 feet 5 inches", label: "5 feet 5 inches" },
            { value: "6 feet 0 inches", label: "6 feet 0 inches" },
            { value: "6 feet 5 inches", label: "6 feet 5 inches" },
            { value: "7 feet 0 inches", label: "7 feet 0 inches" },
            { value: "8 feet 8 inches", label: "8 feet 8 inches" },
          ]}
        />
        <FilterInput
          label="Max Height"
          id="maxHeight"
          name="max"
          type="select"
          value={hightFilter.max}
          onChange={handlehightFilterChange}
          options={[
            { value: "3 feet 5 inches", label: "3 feet 5 inches" },
            { value: "4 feet 0 inches", label: "4 feet 0 inches" },
            { value: "4 feet 5 inches", label: "4 feet 5 inches" },
            { value: "5 feet 0 inches", label: "5 feet 0 inches" },
            { value: "5 feet 5 inches", label: "5 feet 5 inches" },
            { value: "6 feet 0 inches", label: "6 feet 0 inches" },
            { value: "6 feet 5 inches", label: "6 feet 5 inches" },
            { value: "7 feet 0 inches", label: "7 feet 0 inches" },
            { value: "8 feet 8 inches", label: "8 feet 8 inches" },
          ]}
        />
     <FilterInput label="Marital Status" id="maritalStatus" type="select" value={maritalStatusFilter} onChange={handleMaritalStatusChange} options={Getmarragestatusdetails} />
        <FilterInput label="Profile Created By" id="profileCreate" type="select" value={GetProfielcrete} onChange={handlethecreteprofession} options={[{ value: "Self", label: "Self" }, { value: "Family", label: "Family" }]} />
          <FilterInput label="Physical Status" id="physicalStatus" type="select" value={GetPhysicalstatus} onChange={handlephysicalstatus} options={[{ value: "Yes", label: "Yes" }, { value: "No, I am Well", label: "No, I am Well" }]} />
        <FilterInput label="Mother Tongue" id="motherLanguage" type="select" value={Getmotherlanguage} onChange={handlemontherlanguage} options={Getmotherlanguafeoption} />
      </div>

    
      <h2 className="text-2xl font-semibold text-orange-600 mt-8 mb-4 border-b-2 border-orange-300 pb-2">Religious Details</h2>
      <FilterInput
  label="Religion"
  id="religion"
  type="select"
  value={Getreligiondetails}
  onChange={handleReligiondetails}
  options={GetReligiondetails}
  style={{
    width: '100%',
    padding: '10px',
    fontSize: '14px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    backgroundColor: 'white',
    transition: 'border-color 0.3s ease-in-out',
  }}
/>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      

     {/* <FilterInput label="Religion"  id="religion"
      type="select"  value={Getreligiondetails} onChange={handleReligiondetails} options={GetReligiondetails} /> */}
        <FilterSelect label="Caste" value={GetCastDetails} onChange={handlecastdetails} options={castOptions} />
        <FilterSelect label="Sub Caste" value={GetsubCastDetails} onChange={handlesubcastdetails} options={subcast} />
      </div>

     
      <h2 className="text-2xl font-semibold text-orange-600 mt-8 mb-4 border-b-2 border-orange-300 pb-2">Horoscope Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FilterSelect label="Raasi" value={GetrassiDetails} onChange={handlerassidetails} options={formrassidetails} />
        <FilterSelect label="Nakshatra" value={GetnakstasrDetails} onChange={handlenakstardetails} options={formnakstardetails} />
     
      </div>
   <FilterSelect label="Dosha(m)" value={GetdohamDetails} onChange={handledoshamdetails} options={formndoshamdetails} />

      <h2 className="text-2xl font-semibold text-orange-600 mt-8 mb-4 border-b-2 border-orange-300 pb-2">Professional Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FilterSelect label="Occupation" value={GetOccupationDetails} onChange={handleocupationdetails} options={professionOptions} />
        <FilterSelect label="Annual Income" value={GetsalaryDetails} onChange={handlSalarydetails} options={incomeRanges} />
      </div>

      {/* --- Section: Location Details --- */}
      <h2 className="text-2xl font-semibold text-orange-600 mt-8 mb-4 border-b-2 border-orange-300 pb-2">Location Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FilterSelect label="Country" value={Countryget} onChange={handlcountrydetails} options={countries} />
        <FilterSelect label="Citizenship" value={Cirtysensipyget} onChange={handlcitizenshipdetails} options={countries} />
      </div>

      {/* --- Section: Family Details --- */}
      <h2 className="text-2xl font-semibold text-orange-600 mt-8 mb-4 border-b-2 border-orange-300 pb-2">Family Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FilterSelect label="Family Status" value={GetFamilyDetails} onChange={handFamiltvaliuetypedetails} options={Family_values} />
        <FilterSelect label="Family Value" value={GetFamilyvalue} onChange={handFamilystasusdetails} options={Family_status} />
        
      </div>
      <FilterSelect label="Family Type" value={GetHometype} onChange={handHometypedetails} options={hometype} />
    </div>
  </aside>
</Col>
          <Col className="md:w-7/12 w-full">
  <div className="container mx-auto p-4">
    <AnimatePresence>
      {activeTab === "Nearby Match" ? (
        visibleUsers?.filter(user => 
          user.register_number !== registerNumber && 
          !blockedUsers.has(user.register_number) &&  Getthelocation.includes(user.register_number)&&
          user.gender !== GetGender && 
          user.age >= ageFilter.min && 
          user.age <= ageFilter.max && 
          convertHeightToInches(user.height) >= convertHeightToInches(hightFilter.min) &&
          convertHeightToInches(user.height) <= convertHeightToInches(hightFilter.max) &&
          (maritalStatusFilter ? user.marital_status === maritalStatusFilter : true) &&
          (GetPhysicalstatus ? user.physical_status === GetPhysicalstatus : true) &&
          (Getmotherlanguage ? user.mother_language === Getmotherlanguage : true) &&
          (Getreligiondetails ? user.religion === Getreligiondetails : true) &&
          (GetCastDetails && GetCastDetails.length > 0 ? GetCastDetails.some(caste => caste.value === user.cast) : true) &&
          (GetsubCastDetails && GetsubCastDetails.length > 0 
            ? GetsubCastDetails.some(sucaste => sucaste.value === user.subcast) 
            : true
          ) &&
          (GetrassiDetails && GetrassiDetails.length > 0 
            ? GetrassiDetails.some(rassiDetail => rassiDetail.value === user.rassi) 
            : true
          ) &&
          (GetnakstasrDetails && GetnakstasrDetails.length > 0 
            ? GetnakstasrDetails.some(starDetail => starDetail.value === user.star) 
            : true
          ) &&
          (GetdohamDetails && GetdohamDetails.length > 0 
            ? GetdohamDetails.some(DoshamDetail => DoshamDetail.value === user.doahamname) 
            : true
          ) &&
          (GetOccupationDetails && GetOccupationDetails.length > 0 
            ? GetOccupationDetails.some(CocupatuopmDetail => CocupatuopmDetail.value === user.employee_type) 
            : true
          ) &&
          (GetsalaryDetails && GetsalaryDetails.length > 0 
            ? GetsalaryDetails.some(SalaryDetail => SalaryDetail.value === user.salary_duration) 
            : true
          ) &&
          (Countryget && Countryget.length > 0 
            ? Countryget.some(CountryDetail => CountryDetail.value === user.citizenship) 
            : true
          ) &&
          (Cirtysensipyget && Cirtysensipyget.length > 0 
            ? Cirtysensipyget.some(cityzenshipDetail => cityzenshipDetail.value === user.citizenship) 
            : true
          ) &&
          (GetHometype && GetHometype.length > 0 
            ? GetHometype.some(HomeDetail => HomeDetail.value === user.familystatus) 
            : true
          ) &&
          (GetFamilyvalue && GetFamilyvalue.length > 0 
            ? GetFamilyvalue.some(FailyDetail => FailyDetail.value === user.familytype) 
            : true
          ) &&
          (GetFamilyDetails && GetFamilyDetails.length > 0 
            ? GetFamilyDetails.some(HomeValieDetail => HomeValieDetail.value === user.familyvalue) 
            : true
          )
        ).length > 0 ? (
          visibleUsers
            .filter(user => 
              user.register_number !== registerNumber && 
              !blockedUsers.has(user.register_number) &&
              user.gender !== GetGender && 
              user.age >= ageFilter.min &&  Getthelocation.includes(user.register_number)&&
              user.age <= ageFilter.max && 
              convertHeightToInches(user.height) >= convertHeightToInches(hightFilter.min) &&
              convertHeightToInches(user.height) <= convertHeightToInches(hightFilter.max) &&
              (maritalStatusFilter ? user.marital_status === maritalStatusFilter : true) &&
              (GetPhysicalstatus ? user.physical_status === GetPhysicalstatus : true) &&
              (Getmotherlanguage ? user.mother_language === Getmotherlanguage : true) &&
              (Getreligiondetails ? user.religion === Getreligiondetails : true) &&
              (GetCastDetails && GetCastDetails.length > 0 ? GetCastDetails.some(caste => caste.value === user.cast) : true) &&
              (GetsubCastDetails && GetsubCastDetails.length > 0 
                ? GetsubCastDetails.some(sucaste => sucaste.value === user.subcast) 
                : true
              ) &&
              (GetrassiDetails && GetrassiDetails.length > 0 
                ? GetrassiDetails.some(rassiDetail => rassiDetail.value === user.rassi) 
                : true
              ) &&
              (GetnakstasrDetails && GetnakstasrDetails.length > 0 
                ? GetnakstasrDetails.some(starDetail => starDetail.value === user.star) 
                : true
              ) &&
              (GetdohamDetails && GetdohamDetails.length > 0 
                ? GetdohamDetails.some(DoshamDetail => DoshamDetail.value === user.doahamname) 
                : true
              ) &&
              (GetOccupationDetails && GetOccupationDetails.length > 0 
                ? GetOccupationDetails.some(CocupatuopmDetail => CocupatuopmDetail.value === user.employee_type) 
                : true
              ) &&
              (GetsalaryDetails && GetsalaryDetails.length > 0 
                ? GetsalaryDetails.some(SalaryDetail => SalaryDetail.value === user.salary_duration) 
                : true
              ) &&
              (Countryget && Countryget.length > 0 
                ? Countryget.some(CountryDetail => CountryDetail.value === user.citizenship) 
                : true
              ) &&
              (Cirtysensipyget && Cirtysensipyget.length > 0 
                ? Cirtysensipyget.some(cityzenshipDetail => cityzenshipDetail.value === user.citizenship) 
                : true
              ) &&
              (GetHometype && GetHometype.length > 0 
                ? GetHometype.some(HomeDetail => HomeDetail.value === user.familystatus) 
                : true
              ) &&
              (GetFamilyvalue && GetFamilyvalue.length > 0 
                ? GetFamilyvalue.some(FailyDetail => FailyDetail.value === user.familytype) 
                : true
              ) &&
              (GetFamilyDetails && GetFamilyDetails.length > 0 
                ? GetFamilyDetails.some(HomeValieDetail => HomeValieDetail.value === user.familyvalue) 
                : true
              )
            )
            .map((user, index) => (
         
              <motion.div
              key={index}
              className="flex flex-col md:flex-row gap-6 bg-white rounded-lg shadow-lg p-6 border border-red-200 hover:bg-orange-100"
              style={{ width: '550px', marginBottom: '20px' }} 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                user.isRemoving 
                  ? { opacity: 0, scale: 0.5, x: -100 }
                  : { opacity: 1, scale: 1, x: 0 }
              }
              exit={{ opacity: 0, scale: 0.5, x: 100 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
            <div className="relative w-full md:w-48 overflow-hidden rounded-lg  ">
            <Link href={`/Matches/${user.register_number}`}>
            {
            (LoginuseRDetails !== 'Free' || user.Account_Type === 'Free') ? (
              <Image
                className="w-full h-auto rounded-lg object-cover aspect-[3/4] transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
                src={user.image_url?.[0] || "/default-image.jpg"}
                alt="User Profile"
                width={500}
                height={1007}
                onClick={() => handleImageClick(user.image_url?.[0] || "/default-image.jpg")}
              />
            ) : (
              <Image
                className="w-full h-auto rounded-lg object-cover aspect-[3/4] opacity-10 transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
                src={user.image_url?.[0] || "/default-image.jpg"}
                alt="User Profile"
                width={500}
                height={667}
                onClick={() => handleImageClick(user.image_url?.[0] || "/default-image.jpg")}
              />
            )
            }
            </Link>
            <span className="absolute top-2 left-2 bg-orange-500 text-xs font-semibold text-white px-3 py-1 rounded-full">
            NEW
            </span>
            </div>
            
            <div className="flex-1 flex flex-col justify-between">
            <div>
            <Link href={`/Matches/${user.register_number}`} passHref>
              <h2 className="text-xl font-bold text-orange-800 hover:text-orange-500 transition-colors duration-300">
                {user.convenient_name || "No Name"}
              </h2>
            </Link>
            <p className="text-sm text-gray-500 mt-1">{user.register_number} | Last seen a few hours ago</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-2">
              <li><span className="font-medium">Age:</span> {user.age} Yrs</li>
              <li><span className="font-medium">Height:</span> {user.height}</li>
              {
                LoginuseRDetails !== 'Free' && userAccessDetails.includes("Cast") ? (
                  <li><span className="font-medium">Caste:</span> {user.cast}</li>
                ) : ("")
              }
              {
                LoginuseRDetails !== 'Free' && userAccessDetails.includes("Education") ? (
                  <li><span className="font-medium">Education:</span> {user.Higher_education}, {user.employee_type}</li>
                ) : (
                  <li><span className="font-medium">Education:</span> {user.Higher_education}</li>
                )
              }
              <li><span className="font-medium">Location:</span> {user.contact_city}, Tamil Nadu</li>
            </ul>
            </div>
            
            <div className="mt-6 flex gap-2">
            {user.register_number !== registerNumber ? (
              !userselectdesils.has(user.register_number) ? (
                <>

<button
  className="group relative flex items-center justify-center w-full px-6 py-3 bg-red-800/60 backdrop-blur-md text-white text-sm font-semibold rounded-2xl shadow-lg hover:bg-red-700/70 transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-red-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 overflow-hidden"
  onClick={() => blockUser(user.register_number)}
  aria-label="Block or hide this user"
>
  
  <span className="absolute inset-0 z-0 bg-gradient-to-r from-red-600 to-red-900 opacity-30 rounded-2xl blur-xl group-hover:opacity-60 transition-opacity duration-300"></span>

  <span className="absolute -inset-px rounded-2xl border border-red-500 group-hover:animate-pulse"></span>


  <span className="relative z-10 flex items-center">
    <FaBan className="text-lg mr-2 transition-transform duration-300 group-hover:rotate-[-15deg] group-hover:scale-110" />
    Don’t Show
  </span>
</button>
                <button
                  className="flex items-center justify-center w-full px-2 py-3 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-500 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-gray-400"
                  onClick={() => handleSendInterest(user.register_number)}
                >
                  <FaHeart className="text-base mr-2" />
                  Send Interest
                </button>
              </>
              
              
              ) : (
                <>
                <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-2xl hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-xl hover:shadow-2xl">
                  <FaPhoneAlt className="text-lg" />
                  Call Me
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white text-sm font-semibold rounded-2xl hover:bg-orange-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-xl hover:shadow-2xl">
                  <FaEnvelope className="text-lg" />
                  Mail Me
                </button>
              </>
              
              )
            ) : (
              <button className="px-5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-all duration-300 shadow-md hover:shadow-lg">
                This is You
              </button>
            )}
            </div>
            </div>
            </motion.div>
            ))
        ) : (
          <div>
        {getvisibleUsers.length > 0 ? (
  getvisibleUsers
  .filter( user=>user.Gender !== GetGender && !blockedUsers.has(user.register_number)&& user.gender !== GetGender && 
  user.ubd_age >= ageFilter.min && 
  user.ubd_age <= ageFilter.max &&
  convertHeightToInches(user.ubd_height) >= convertHeightToInches(hightFilter.min) &&
  convertHeightToInches(user.ubd_height) <= convertHeightToInches(hightFilter.max) &&
  (maritalStatusFilter ? user.marital_status === maritalStatusFilter : true) &&

  (GetPhysicalstatus ? user.ubd_physical_status === GetPhysicalstatus : true) &&
  (Getmotherlanguage ? user.mother_language === Getmotherlanguage : true) &&
  (Getreligiondetails ? user.religion === Getreligiondetails : true) &&
  (GetCastDetails && GetCastDetails.length > 0 ? GetCastDetails.some(caste => caste.value === user.cast) : true) &&
  (GetsubCastDetails && GetsubCastDetails.length > 0 
    ? GetsubCastDetails.some(sucaste => sucaste.value === user.subcast) 
    : true
  ) &&
  (GetrassiDetails && GetrassiDetails.length > 0 
    ? GetrassiDetails.some(rassiDetail => rassiDetail.value === user.rassi) 
    : true
  ) &&
  (GetnakstasrDetails && GetnakstasrDetails.length > 0 
    ? GetnakstasrDetails.some(starDetail => starDetail.value === user.star) 
    : true
  ) &&
  (GetdohamDetails && GetdohamDetails.length > 0 
    ? GetdohamDetails.some(DoshamDetail => DoshamDetail.value === user.doahamname) 
    : true
  ) &&
  (GetOccupationDetails && GetOccupationDetails.length > 0 
    ? GetOccupationDetails.some(CocupatuopmDetail => CocupatuopmDetail.value === user.employee_type) 
    : true
  ) &&
  (GetsalaryDetails && GetsalaryDetails.length > 0 
    ? GetsalaryDetails.some(SalaryDetail => SalaryDetail.value === user.salary_duration) 
    : true
  ) &&
  (Countryget && Countryget.length > 0 
    ? Countryget.some(CountryDetail => CountryDetail.value === user.citizenship) 
    : true
  ) &&
  (Cirtysensipyget && Cirtysensipyget.length > 0 
    ? Cirtysensipyget.some(cityzenshipDetail => cityzenshipDetail.value === user.citizenship) 
    : true
  ) &&
  (GetHometype && GetHometype.length > 0 
    ? GetHometype.some(HomeDetail => HomeDetail.value === user.familystatus) 
    : true
  ) &&
  (GetFamilyvalue && GetFamilyvalue.length > 0 
    ? GetFamilyvalue.some(FailyDetail => FailyDetail.value === user.familytype) 
    : true
  ) &&
  (GetFamilyDetails && GetFamilyDetails.length > 0 
    ? GetFamilyDetails.some(HomeValieDetail => HomeValieDetail.value === user.familyvalue) 
    : true
  )
)
  
  .map((user, index) => (
    <motion.div
  key={index}
  className="flex flex-col md:flex-row gap-6 bg-white rounded-lg shadow-lg p-6 border border-red-200 hover:bg-orange-100"
  style={{ width: '550px', marginBottom: '20px' }} 
  initial={{ opacity: 0, scale: 0.9 }}
  animate={
    user.isRemoving 
      ? { opacity: 0, scale: 0.5, x: -100 }
      : { opacity: 1, scale: 1, x: 0 }
  }
  exit={{ opacity: 0, scale: 0.5, x: 100 }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
>
<div className="relative w-full md:w-48 overflow-hidden rounded-lg  ">
<Link href={`/Matches/${user.register_number}`}>
{
(LoginuseRDetails !== 'Free' || user.Account_Type === 'Free') ? (
  <Image
    className="w-full h-auto rounded-lg object-cover aspect-[3/4] transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
    src={user.image_url?.[0] || "/default-image.jpg"}
    alt="User Profile"
    width={500}
    height={1007}
    onClick={() => handleImageClick(user.image_url?.[0] || "/default-image.jpg")}
  />
) : (
  <Image
    className="w-full h-auto rounded-lg object-cover aspect-[3/4] opacity-10 transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
    src={user.image_url?.[0] || "/default-image.jpg"}
    alt="User Profile"
    width={500}
    height={667}
    onClick={() => handleImageClick(user.image_url?.[0] || "/default-image.jpg")}
  />
)
}
</Link>
<span className="absolute top-2 left-2 bg-orange-500 text-xs font-semibold text-white px-3 py-1 rounded-full">
NEW
</span>
</div>

<div className="flex-1 flex flex-col justify-between">
<div>
<Link href={`/Matches/${user.register_number}`} passHref>
  <h2 className="text-xl font-bold text-orange-800 hover:text-orange-500 transition-colors duration-300">
    {user.convenient_name || "No Name"}
  </h2>
</Link>
<p className="text-sm text-gray-500 mt-1">{user.register_number} | Last seen a few hours ago</p>
<ul className="mt-4 text-sm text-gray-700 space-y-2">
  <li><span className="font-medium">Age:</span> {user.ubd_age} Yrs</li>
  <li><span className="font-medium">Height:</span> {user.ubd_height}</li>
  {
    LoginuseRDetails !== 'Free' && userAccessDetails.includes("Cast") ? (
      <li><span className="font-medium">Caste:</span> {user.cast}</li>
    ) : ("")
  }
  {
    LoginuseRDetails !== 'Free' && userAccessDetails.includes("Education") ? (
      <li><span className="font-medium">Education:</span> {user.Higher_education}, {user.employee_type}</li>
    ) : (
      <li><span className="font-medium">Education:</span> {user.Higher_education}</li>
    )
  }
  <li><span className="font-medium">Location:</span> {user.contact_city}, Tamil Nadu</li>
</ul>
</div>

<div className="mt-6 flex gap-2">
{user.register_number !== registerNumber ? (
  !userselectdesils.has(user.register_number) ? (
    <>
 <button
  className="group relative flex items-center justify-center w-full px-6 py-3 bg-red-800/60 backdrop-blur-md text-white text-sm font-semibold rounded-2xl shadow-lg hover:bg-red-700/70 transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-red-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 overflow-hidden"
  onClick={() => blockUser(user.register_number)}
  aria-label="Block or hide this user"
>
  
  <span className="absolute inset-0 z-0 bg-gradient-to-r from-red-600 to-red-900 opacity-30 rounded-2xl blur-xl group-hover:opacity-60 transition-opacity duration-300"></span>

  <span className="absolute -inset-px rounded-2xl border border-red-500 group-hover:animate-pulse"></span>


  <span className="relative z-10 flex items-center">
    <FaBan className="text-lg mr-2 transition-transform duration-300 group-hover:rotate-[-15deg] group-hover:scale-110" />
    Don’t Show
  </span>
</button>

    <button
      className="flex items-center justify-center w-full px-2 py-3 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-500 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-gray-400"
      onClick={() => handleSendInterest(user.register_number)}
    >
      <FaHeart className="text-base mr-2" />
      Send Interest
    </button>
  </>
  
  
  ) : (
    <>
    <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-2xl hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-xl hover:shadow-2xl">
      <FaPhoneAlt className="text-lg" />
      Call Me
    </button>
    <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white text-sm font-semibold rounded-2xl hover:bg-orange-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-xl hover:shadow-2xl">
      <FaEnvelope className="text-lg" />
      Mail Me
    </button>
  </>
  
  )
) : (
  <button className="px-5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-all duration-300 shadow-md hover:shadow-lg">
    This is You
  </button>
)}
</div>
</div>
</motion.div>
    
  ))
) : (
  <div className="text-center text-gray-500 text-lg font-semibold mt-6">
   
  </div>
)}

        </div>
        )
      ) : (
        <motion.p className="text-red-500 text-center"></motion.p>
      )}
    </AnimatePresence>
  </div>
</Col>



        </Row>
      </Container>
    </>
  );
}