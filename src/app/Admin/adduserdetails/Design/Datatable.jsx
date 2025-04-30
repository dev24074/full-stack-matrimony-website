'use client';
import { useEffect, useState, useMemo } from 'react';
import { FaPlus, FaFileExport, FaCog, FaTimes, FaEye } from 'react-icons/fa';
import { FaToggleOff, FaToggleOn } from 'react-icons/fa6';
import { GrEdit } from 'react-icons/gr';
import { MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { FaUser, FaPhone, FaIdBadge } from 'react-icons/fa';
import * as XLSX from 'xlsx';
import { ChevronDown } from 'lucide-react';
import { MultiSelect } from 'primereact/multiselect'; // Ensure you have installed 'primereact' library
import 'primereact/resources/themes/saga-blue/theme.css'; // Optional: Theme CSS
import 'primereact/resources/primereact.min.css'; // PrimeReact core CSS
import 'primeicons/primeicons.css'; // PrimeIcons CSS

const API_BASE = "/Admin/Api/Doshamadminapi";
const usergetpi = "/Admin/Api/UserRegisterapi";

const statusColor = {
  Active: 'text-green-600',
  Suspended: 'text-red-600',
  Inactive: 'text-yellow-500',
};

const FilterInputs = ({ filters, setFilters }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;

   
    if (name === "registerNumber" || name === "adminId") {
      if (!/^\d*$/.test(value)) return; 
    }

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="email"
          value={filters.email}
          onChange={handleInputChange}
          placeholder="Filter By Email"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaUser className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="registerNumber"
          value={filters.registerNumber}
          onChange={handleInputChange}
          placeholder="Filter by User Register Number"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaIdBadge className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="adminId"
          value={filters.adminId}
          onChange={handleInputChange}
          placeholder="Filter By Admin Id"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaIdBadge className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
    </div>
  );
};

const Addusertable = () => {
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setuserdata] = useState([]);
  const[Getcastdetails,SetGetCastdetails]=useState([]);
  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    AdminNumber: "",
    choosetherelative: "",
    Gender: "Not Specified",
    Doshamname: "",
    registerNumber: "",
     feet: '',
    inches: '',
      password: "",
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
    imagePreview: "",
    contact_person_name: "",
    convenient_name: "",
    convenient_time: "",
    contact_number: "",
    street: "",
    pincode: "",
  });
  const [filters, setFilters] = useState({

    email: "",
  });
  const [religionDetails, setReligionDetails] = useState([]);
  const [AdminNumber, SetAdminnumber] = useState([])
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [Selecteduser, Setuserdetails] = useState(null);
  const [isFullViewModalOpen, setIsFullViewModalOpen] = useState(false);
  const [fullViewUser, setFullViewUser] = useState(null);
  const [getmarragestastus, setmarragestastus] = useState(null);
  const [getmotherlanguage, setmotherlanguage] = useState([]);
const[GetsetReligions,setReligions]=useState([])
const [data, setData] = useState([]);
const [filteredCasts, setFilteredCasts] = useState([]);
const [filteredSubcasts, setFilteredSubcasts] = useState([]);
const[userdetailssetup,setdatafullget]=useState([]);
const[getSubcast,setsubcast]=useState([]);
const[getReligion,setReligion]=useState([]);
const[GetRassidetails,setRassidetails]=useState([]);
const[GetNakstar,setnakksatra]=useState([]);
const[GetGothram,setGothram]=useState([]);
const[GetDoshamname,setDoshamname]=useState([]);
const[Getfoodtype,setfoodtype]=useState([]);
const[GetHometype,setHometype]=useState([]);
const[GetEducationype,setEducationtype]=useState([]);
const[Geroccupationtype,setoccupationtype]=useState([]);
const[GetSalarydetails,setsalarydetails]=useState([]);
const[Getfamilystatus,setfamilystatus]=useState([]);
const[Getfamilyvalue,setfamilyvalue]=useState([]);


  const handleRowClick = (rowId) => {
    setActiveRowId(rowId !== activeRowId ? rowId : null);
  };

  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({
        id: row.id,
        Doshamname: row.Doshamname || "",

      });
    } else {
      setFormData({
        id: "",
        Doshamname: "",

      });
    }
    setIsModalOpen(!isModalOpen);
  };

  const toggleAddUserModal = (user) => {
    Setuserdetails(user?.Rigsternumber || ""); // Provide a fallback value if Rigsternumber is undefined
    setIsAddUserModalOpen(!isAddUserModalOpen);
  };

  const toggleFullViewModal = (user = null) => {
    setFullViewUser(user);
    setIsFullViewModalOpen(!isFullViewModalOpen);
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let updatedFormData = {
      ...formData,
      [name]: value,
    };
  
    // Auto-calculate age when DOB changes
    if (name === "date_of_birth") {
      const age = calculateAge(value);
      updatedFormData.age = age.toString();
    }
  
    setFormData(updatedFormData);
  };
  console.log(Selecteduser,"data");

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const formDataToSend = new FormData();
    formDataToSend.append("email", formData.email);
    formDataToSend.append("mobile", formData.mobile);
    formDataToSend.append("AdminNumber", formData.AdminNumber);
    formDataToSend.append("choosetherelative", formData.choosetherelative);
    formDataToSend.append("Gender", formData.Gender);
    formDataToSend.append("height", formData.height); // Ensure height is included
    console.log('Height in inches:', formData.height); // Log the calculated height

    const response = await fetch("/Admin/Api/UserRegisterapi", {
      method: "POST",
      body: formDataToSend,
    });

    if (response.ok) {
      const data = await response.json();
      toast.success("User added successfully!");
      console.log("Generated Password:", data.password);
      toggleModal();
      fetchData();
    } else {
      const errorData = await response.json();
      toast.error(errorData.error || "Failed to save user. Please try again.");
    }
  } catch (err) {
    console.error("Error saving user:", err);
    toast.error("An error occurred. Please try again.");
  } finally {
    setLoading(false);
  }
};

  const openDeleteModal = (id) => {
    setDeleteUserId(id);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteUserId(null);
    setIsDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    if (!deleteUserId) return;
    setActionLoadingId(deleteUserId);
    try {
      const response = await fetch(`${API_BASE}/${deleteUserId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: deleteUserId }),
      });

      if (response.ok) {
        toast.success("User deleted successfully!");
        fetchData();
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to delete user. Please try again.");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
      toast.error("An error occurred. Please try again.");
    } finally {
      setActionLoadingId(null);
      closeDeleteModal();
    }
  };

  const toggleAccountStatus = async (id, status) => {
    setActionLoadingId(id);
    try {
      const response = await fetch(`${API_BASE}/${id}?id=${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, useraccounttype: status }),
      });

      if (response.ok) {
        toast.success(`User account set to ${status}!`);
        fetchData();
      } else {
        toast.error(`Failed to update status to ${status}.`);
      }
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("An error occurred. Please try again.");
    } finally {
      setActionLoadingId(null);
    }
  };

  const fetchData = async () => {
    try {
      const res = await fetch("/Admin/Api/UserRegisterapi");
      const json = await res.json();
      const Userdetails = Array.isArray(json.users) ? json.users : []
      setuserdata(Userdetails);
      SetAdminnumber(Userdetails.AdminNumber)
    } catch (err) {
      console.error("Failed to fetch data", err);
      toast.error("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };
  console.log(AdminNumber);


  useEffect(() => {
    fetchData();
  }, []);
  console.log("Data", userdata);
  const filteredData = useMemo(() => {
    return userdata.filter((user) =>

      (user.email?.toLowerCase?.() || "").includes(filters.email.toLowerCase())
    );
  }, [userdata, filters]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(userdata.map((user, idx) => ({
      SNo: idx + 1,
      Doshamname: user.Doshamname,
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dosham Data");
    XLSX.writeFile(workbook, "DoshamData.xlsx");
  };

  const handleAddUserSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    formData.set("height", `${formData.get("feet") || 0} feet ${formData.get("inches") || 0} inches`);

    try {
      const response = await fetch("/Admin/Api/UserRegisterapi/AllDetails", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        toast.success("User details added successfully!");
        console.log("Response:", data);
        toggleAddUserModal();
        fetchData(); // Refresh the user data
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to add user details.");
      }
    } catch (error) {
      console.error("Error adding user details:", error);
      toast.error("An error occurred. Please try again.");
    }
  };
  
  const handleFeetChange = (e) => {
    const feet = e.target.value;
    setFormData((prev) => ({
      ...prev,
      feet,
      height: `${feet || 0} feet ${prev.inches || 0} inches`, // Ensure height is always populated
    }));
  };
  
  const handleInchesChange = (e) => {
    const inches = e.target.value;
    setFormData((prev) => ({
      ...prev,
      inches,
      height: `${prev.feet || 0} feet ${inches || 0} inches`, // Ensure height is always populated
    }));
  };

  useEffect(() => {
    const fetchmarragestatus = async () => {
      try {
        const response = await fetch('/Admin/Api/Basicdetails/marragestatus');
        const result = await response.json();
        console.log("Raw result:", result);
        
        const languages = result?.map(item => item.Marragestatus) || [];
        console.log("Extracted Languages:", languages);
  
        setmarragestastus(languages);
      } catch (error) {
        console.error('Error fetching languages:', error);
      }
    };
  
    fetchmarragestatus();
  }, []);


  useEffect(() => {
    const fetchmotherlanguage = async () => {
      try {
        const response = await fetch('/Admin/Api/Basicdetails/Language');
        const result = await response.json();
        console.log("Raw result:", result);
        
        const languages = result?.map(item => item.MotherTongue) || [];
        console.log("Extracted Languages:", languages);
  
        setmotherlanguage(languages);
      } catch (error) {
        console.error('Error fetching languages:', error);
      }
    };
  
    fetchmotherlanguage();
  }, []);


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


console.log("Cast",GetsetReligions);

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
    console.log("Subcat",uniqueSubcasts);
    
    setFilteredSubcasts(uniqueSubcasts);
  }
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
      const familystatus = result?.familystatus?.map(item => item.FamilyType) || []; 
      const familyvalue = result?.familytype?.map(item => item.FamilyType) || []; 
    
      SetGetCastdetails(cast); 
      setsubcast(subcast)
      setReligion(Religion)
      setRassidetails(Rassi);
      setnakksatra(Naksata)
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


console.log(Getcastdetails,"cast");
console.log(getSubcast,"subcast");
console.log(getReligion,"Religions");
console.log(GetGothram,"GetGothram");
console.log(Getfoodtype,"Foodtype");
console.log(GetHometype,"HomeType");
console.log(GetEducationype,"Education");
console.log(Geroccupationtype,"Occupation");
console.log(GetSalarydetails,"Anmoubt");
console.log(Getfamilystatus,"familystaus");
console.log(Getfamilyvalue,"Family Value");



const handleMultipleChange = (field, value) => {
  setFormData((prev) => ({
    ...prev,
    [field]: value,
  }));
};


  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">User <span className="font-bold">Management</span></h2>
        <div className="flex flex-col md:flex-row gap-2">
          <button
            onClick={exportToExcel}
            className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center justify-center"
          >
            <FaFileExport className="mr-2" />
            Export to Excel
          </button>
          <button
            onClick={() => toggleModal(false)}
            className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center justify-center"
          >
            <FaPlus className="mr-2" />
            Add User
          </button>
        </div>
      </div>

      <FilterInputs filters={filters} setFilters={setFilters} />

      <div className="table-container mt-4 overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="px-4 py-2 text-left">S.No</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Add user Details</th>
              <th className="px-4 py-2 text-left">User Register Number</th>

              <th className="px-4 py-2 text-left">Admin ID</th>


              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.filter(user => user.AdminNumber).length > 0 ? (
              paginatedData
                .filter(user => user.AdminNumber)
                .map((user, idx) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2 text-black">
                      {(currentPage - 1) * itemsPerPage + idx + 1}
                    </td>
                    <td className="px-4 py-2 text-black">
                      {user.email || "No Email Available"}
                    </td>
                    <td className="px-4 py-2 text-black">
                      {user.Rigsternumber || "No Rigster Number Available"}
                    </td>
                    <td>
                      <button
                        onClick={() => toggleAddUserModal(user)}
                        className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center justify-center"
                      >
                        <FaPlus className="mr-2" />
                        Add User Details
                      </button>
                    </td>
                    <td className="px-4 py-2 text-black">
                      {user.AdminNumber}
                    </td>
                    <td className="px-4 py-2 space-x-2">
                      <button onClick={() => toggleFullViewModal(user)}>
                        <FaEye style={{ fontSize: '30px' }} className="text-blue-500" />
                      </button>
                    
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  No users with Admin Number found.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center px-4 py-3 text-sm text-gray-600">
        <div>Showing {paginatedData.length} of {filteredData.length} entries</div>
        <div className="flex space-x-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => handlePageChange(num)}
              className={`px-3 py-1 rounded ${num === currentPage ? 'bg-orange-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0  bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 sm:p-8 space-y-6">

            <div className="flex justify-between items-center border-b pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                {isEditMode ? "Edit Management User" : "Add Management User"}
              </h2>
              <button
                onClick={() => toggleModal()}
                className="text-gray-500 hover:text-red-500 text-xl"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="Enter Email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="Enter Mobile Number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Admin Number
                  </label>
                  <input
                    type="text"
                    name="AdminNumber"
                    value={formData.AdminNumber}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="Enter Admin Number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Relationship
                  </label>
                  <input
                    type="text"
                    name="choosetherelative"
                    value={formData.choosetherelative}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="Enter Relationship"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <select
                    name="Gender"
                    value={formData.Gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  >
                    <option value="Not Specified">Not Specified</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                {/* Edit Mode */}
                {isEditMode && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Register Number
                      </label>
                      <input
                        type="text"
                        name="registerNumber"
                        value={formData.registerNumber || ""}
                        readOnly
                        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                        placeholder="Register Number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                      </label>
                      <input
                        type="text"
                        name="password"
                        value={formData.password || ""}
                        readOnly
                        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                        placeholder="Password"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={toggleModal}
                  className="bg-gray-200 text-gray-700 px-5 py-2 rounded-md hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition"
                >
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {isDeleteModalOpen && (
        <div className="fixed inset-0  bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-md space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-xl font-semibold text-gray-800">Confirm Deletion</h3>
              <button onClick={closeDeleteModal} className="text-gray-500 hover:text-red-500 text-xl">
                <FaTimes />
              </button>
            </div>
            <div className="text-gray-700 text-sm sm:text-base">
              Are you sure you want to delete this user? This action cannot be undone.
            </div>
            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={closeDeleteModal}
                className="bg-gray-200 text-gray-700 px-5 py-2 rounded-md hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-600 text-white px-5 py-2 rounded-md hover:bg-red-700 transition"
              >
                {actionLoadingId === deleteUserId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}


      {isAddUserModalOpen && (
        <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-1xl p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Add User Details</h2>
              <button
                onClick={toggleAddUserModal}
                className="text-gray-500 hover:text-red-500 text-xl"
              >
                &times;
              </button>
            </div>
            <form className="space-y-6" onSubmit={handleAddUserSubmit}>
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
                        const reader = new FileReader();
                        reader.onload = () => {
                          setFormData((prev) => ({ ...prev, imagePreview: reader.result }));
                        };
                        reader.readAsDataURL(file);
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
                  {formData.imagePreview && (
                    <img
                      src={formData.imagePreview}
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
                    onChange={(e) => Setuserdetails(e.target.value)}
                    className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="Enter Rigsternumber"
                  />
                </div>
             
             
                <div className="bg-orange-100 rounded-2xl shadow-md p-6 w-full mb-6">
  {/* Marital Status */}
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

  {formData.marital_status !== "single" && formData.marital_status !== "" && (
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

    {/* Convenient Name */}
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

  {/* Age & DOB */}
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
            onChange={handleChange}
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
    {/* Rassi */}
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
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={toggleAddUserModal}
                  className="bg-gray-200 text-gray-700 px-5 py-2 rounded-md hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition"
                >
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

{isFullViewModalOpen && fullViewUser && (
  <div className="fixed inset-0  bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
          <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          User Full Details
        </h2>
        <button
          onClick={toggleFullViewModal}
          className="text-gray-500 hover:text-red-500 text-2xl font-bold"
        >
          &times;
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 mt-6 text-sm sm:text-base">
        <div>
          <span className="font-semibold text-gray-600">Email:</span>
          <span style={{color:'black'}} >{fullViewUser.email || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Mobile:</span>
          <span style={{color:'black'}}>{fullViewUser.mobile || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Admin Number:</span>
          <span style={{color:'black'}}>{fullViewUser.AdminNumber || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Gender:</span>
          <span style={{color:'black'}}>{fullViewUser.Gender || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Relationship:</span>
          <span style={{color:'black'}}>{fullViewUser.choosetherelative || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Register Number:</span>
          <span style={{color:'black'}}>{fullViewUser.Rigsternumber || "N/A"}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end pt-6">
        <button
          onClick={toggleFullViewModal}
          className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}


    </div>
  );
};

export default Addusertable;
