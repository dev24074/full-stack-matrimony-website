'use client';
import Image from 'next/image';
import { useEffect, useState, useMemo } from 'react';
import { FaPlus, FaFileExport, FaUser } from 'react-icons/fa';
import { FaEye } from 'react-icons/fa6';
import { GrEdit } from 'react-icons/gr';
import { MdDelete } from 'react-icons/md';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import * as XLSX from 'xlsx';
import { IoMdCloseCircle } from "react-icons/io";

const API_BASE = "/Admin/Api/detailsofusers";

const FilterInputs = ({ filters, setFilters }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="firstname"
          value={filters.firstname}
          onChange={handleInputChange}
          placeholder="Filter by firstname Name"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaUser className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
    </div>
  );
};

const Registeruserdetails = () => {
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setUserdata] = useState([]);
  const [formData, setFormData] = useState({ firstname: "" });
  const [filters, setFilters] = useState({ firstname: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const [fullViewUser, setFullViewUser] = useState(null);
  const [isFullViewModalOpen, setIsFullViewModalOpen] = useState(false);

  const itemsPerPage = 5;

  const toggleFullViewModal = (user = null) => {
    setFullViewUser(user);
    setIsFullViewModalOpen(!isFullViewModalOpen);
  };

  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({ id: row.id, firstname: row.firstname || "" });
    } else {
      setFormData({ id: "", firstname: "" });
    }
    setIsModalOpen(!isModalOpen);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value || "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isEditMode ? `${API_BASE}/${formData.id}` : API_BASE;
      const method = isEditMode ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: formData.firstname,
          ...(isEditMode && { id: formData.id }),
        }),
      });

      if (response.ok) {
        toast.success(isEditMode ? "User updated successfully!" : "User added successfully!");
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
        headers: { "Content-Type": "application/json" },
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

  const fetchData = async () => {
    try {
      const res = await fetch(API_BASE);
      const json = await res.json();
      if (Array.isArray(json)) {
        setUserdata(json);
      } else if (Array.isArray(json.data)) {
        setUserdata(json.data);
      } else {
        console.warn("Unexpected response format:", json);
        setUserdata([]);
      }
    } catch (err) {
      console.error("Failed to fetch data", err);
      toast.error("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    return userdata.filter((user) =>
      (user.firstname?.toLowerCase?.() || "").includes(filters.firstname.toLowerCase())
    );
  }, [userdata, filters]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(userdata.map((user, idx) => ({
      SNo: idx + 1,
      firstname: user.contact_person_name,
      
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "User Data");
    XLSX.writeFile(workbook, "UserData.xlsx");
  };

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">User <span className="font-bold">Management</span></h2>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={exportToExcel} className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center">
            <FaFileExport className="mr-2" /> Export to Excel
          </button>
       
        </div>
      </div>

      <FilterInputs filters={filters} setFilters={setFilters} />

      <div className="table-container mt-4 overflow-x-auto">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading users...</div>
        ) : (
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="px-4 py-2 text-left">S.No</th>
                <th className="px-4 py-2 text-left">User Register Number</th>
                <th className="px-4 py-2 text-left">User Name</th>
                <th className="px-4 py-2 text-left">Account Type</th>
                <th className="px-4 py-2 text-left">Mobile Number</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Package Status</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
  {paginatedData.map((user, idx) => (
    <tr key={user.user_id} className="border-2xl hover:bg-gray-50">
      <td className="px-4 py-2 text-black">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
      <td className="px-4 py-2 text-black">{user.Rigsternumber}</td>
      <td className="px-4 py-2 text-black">{user.convenient_name}</td>
      <td className="px-4 py-2 text-black">{user.Account_Type}</td>
      <td className="px-4 py-2 text-black">{user.mobile}</td>
      <td className="px-4 py-2 text-black">{user.email}</td>
      <td className="px-4 py-2 text-black">
  <span
    className={`font-semibold ${
      user.Account_Type === "Free" ? "text-red-500" : "text-green-500"
    }`}
  >
    {user.Account_Type === "Free" ? "InActive" : "Active"}
  </span>
</td>

     
      <td className="px-4 py-2 space-x-2">
        <button onClick={() => toggleFullViewModal(user)}>
          <FaEye style={{ fontSize: '30px' }} className="text-blue-500" />
        </button>
      
      </td>
    </tr>
  ))}
</tbody>

          </table>
        )}
      </div>

      <div className="flex justify-between items-center px-4 py-3 text-sm text-gray-600">
        <div>Showing {paginatedData.length} of {filteredData.length} entries</div>
        <div className="flex space-x-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`px-3 py-1 rounded ${num === currentPage ? 'bg-orange-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
      {isFullViewModalOpen && fullViewUser && (
  <div className="fixed inset-0   bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] p-6 sm:p-8 overflow-y-auto">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">User Full Details</h2>
      
        <button
  onClick={toggleFullViewModal}
  className="flex items-center justify-center h-12 w-12 rounded-full text-orange-500 bg-orange-100 hover:bg-red-500 hover:text-white shadow-lg transition duration-300 transform hover:scale-110"
>
  <IoMdCloseCircle className="text-2xl md:text-3xl" />
</button>


      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
  {fullViewUser.image_url?.[0] && (
    <Image
      src={fullViewUser.image_url[0]}
      alt="User image"
      height={100}
      width={150}
      className="border border-gray-300 rounded-lg object-cover"
    />
  )}
  <div>
  <div className="grid grid-cols-1 sm:grid-cols-4 gap-x-10 gap-y-4 mt-6 text-sm sm:text-base">
  <div>
      <span className="font-semibold text-gray-600">User Name:</span>{" "}
      <span className="text-black">{fullViewUser.convenient_name || "N/A"}</span>
    </div>
    <div>
          <span className="font-semibold text-gray-600">Register Number:</span>{" "}
          <span className="text-black">{fullViewUser.Rigsternumber || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Phone Number:</span>{" "}
          <span className="text-black">{fullViewUser.mobile || "N/A"}</span>
        </div>
        <div>
          <span className="font-semibold text-gray-600">Email Address :</span>{" "}
          <span className="text-black">{fullViewUser.email || "N/A"}</span>
        </div>
    </div>
   

  </div>
</div>


      <div className="grid grid-cols-1 sm:grid-cols-4 gap-x-10 gap-y-9 mt-6 text-sm sm:text-base">
       
       
        <div>
        <span className="font-semibold text-gray-600">Account Type : </span>
          <span
    className={`font-semibold ${
      fullViewUser.Account_Type === "Free" ? "text-red-500" : "text-green-500"
    }`}
  >
    {fullViewUser.Account_Type === "Free" ? "InActive" : "Active"}
  </span>
        </div>
        <div>
  <span className="font-semibold text-gray-600">User Join Date:</span>{" "}
  <span style={{ color: "black" }}>
    {fullViewUser.user_created_at
      ? new Date(fullViewUser.user_created_at).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
        })
      : "N/A"}
  </span>
</div>

<div>
      <span className="font-semibold text-gray-600">Marrage Status:</span>{" "}
      <span className="text-black">{fullViewUser.marital_status || "N/A"}</span>
    </div>
    <div>
  <span className="font-semibold text-gray-600">Physical Status:</span>
  <span className="text-black">
    {fullViewUser.physical_status === "Yes" ?fullViewUser.physical_status: fullViewUser.physical_reason} 
  </span>
</div>

<div>
      <span className="font-semibold text-gray-600"> Age :</span>{" "}
      <span className="text-black"> {fullViewUser.age}</span>
    </div>
    <div>
      <span className="font-semibold text-gray-600"> Hight :</span>{" "}
      <span className="text-black"> {fullViewUser.height}</span>
    </div>
    
    <div>
      <span className="font-semibold text-gray-600"> Body Type :</span>{" "}
      <span className="text-black"> {fullViewUser.body_type}</span>
    </div>
    <div>
      <span className="font-semibold text-gray-600"> Complexion :</span>{" "}
      <span className="text-black"> {fullViewUser.complexion}</span>
    </div>
    <div>
      <span className="font-semibold text-gray-600"> Mother Language :</span>{" "}
      <span className="text-black"> {fullViewUser.mother_language}</span>
    </div>

    <div>
  <span className="font-semibold text-gray-600">Date Of Birth:</span>{" "}
  <span style={{ color: "black" }}>
    {fullViewUser.date_of_birth
      ? new Date(fullViewUser.date_of_birth).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
        })
      : "N/A"}
  </span>
</div>


 


    
      <div>
          <span className="font-semibold text-gray-600"> Family Status:</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.familystatus) && fullViewUser.familystatus.length > 0
      ? fullViewUser.familystatus
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.familystatus === "string" && fullViewUser.familystatus.trim() !== ""
        ? fullViewUser.familystatus
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>  
        <div>
          <span className="font-semibold text-gray-600"> Family Value:</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.familyvalue) && fullViewUser.familyvalue.length > 0
      ? fullViewUser.familyvalue
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.familyvalue === "string" && fullViewUser.familyvalue.trim() !== ""
        ? fullViewUser.familyvalue
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>
        <div>
          <span className="font-semibold text-gray-600"> Family Type:</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.familytype) && fullViewUser.familytype.length > 0
      ? fullViewUser.familytype
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.familytype === "string" && fullViewUser.familytype.trim() !== ""
        ? fullViewUser.familytype
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>  
        <div>
          <span className="font-semibold text-gray-600">Contact Family Member:</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.convenient_name) && fullViewUser.convenient_name.length > 0
      ? fullViewUser.convenient_name
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.convenient_name === "string" && fullViewUser.convenient_name.trim() !== ""
        ? fullViewUser.convenient_name
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>    
        <div>
          <span className="font-semibold text-gray-600">Contact Family Member:</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.convenient_name) && fullViewUser.convenient_name.length > 0
      ? fullViewUser.convenient_name
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.convenient_name === "string" && fullViewUser.convenient_name.trim() !== ""
        ? fullViewUser.convenient_name
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>   


        <div>
          <span className="font-semibold text-gray-600">Contact Timeing :</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.convenient_time) && fullViewUser.convenient_time.length > 0
      ? fullViewUser.convenient_time
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.convenient_time === "string" && fullViewUser.convenient_time.trim() !== ""
        ? fullViewUser.convenient_time
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>

           <div>
      <span className="font-semibold text-gray-600"> Mother Language :</span>{" "}
      <span className="text-black"> {fullViewUser.sibling}</span>
    </div> 
        

</div>
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-10 gap-y-9 mt-6 text-sm sm:text-base">
      <div>
          <span className="font-semibold text-gray-600">User About on Details :</span>
          <br></br>
           <span className="text-black ">{fullViewUser.about_me || "N/A"}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9 mt-6 text-sm sm:text-base">
        <div className="mb-2">
  <span className="font-semibold text-gray-600">Preference Mother Tongue:</span>
  <span className="text-black ml-2">
    {Array.isArray(fullViewUser.preferencemothertongue) && fullViewUser.preferencemothertongue.length > 0
      ? fullViewUser.preferencemothertongue
          .map((lang) => lang.charAt(0).toUpperCase() + lang.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.preferencemothertongue === "string" && fullViewUser.preferencemothertongue.trim() !== ""
        ? fullViewUser.preferencemothertongue
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
  </span>
</div>
<div className="mb-2">
  <span className="font-semibold text-gray-600">Preference Star:</span>
  <span className="text-black ml-2">
    {fullViewUser.preferencesatrt && fullViewUser.preferencesatrt.length > 0
      ? fullViewUser.preferencesatrt
          .map((lang) => lang.charAt(0).toUpperCase() + lang.slice(1).toLowerCase())
          .join(", ")
      : "N/A"}
  </span>
</div>


        <div className="mb-2">
  <span className="font-semibold text-gray-600">Preference Rassi:</span>
  <span className="text-black ml-2">
    {fullViewUser.preferencerassi && fullViewUser.preferencerassi.length > 0
      ? fullViewUser.preferencerassi
          .map((lang) => lang.charAt(0).toUpperCase() + lang.slice(1).toLowerCase())
          .join(", ")
      : "N/A"}
  </span>
</div>

<div className="mb-2">
  <span className="font-semibold text-gray-600">Preference Dosham:</span>
  <span className="text-black ml-2">
    {Array.isArray(fullViewUser.preferencedosham) && fullViewUser.preferencedosham.length > 0
      ? fullViewUser.preferencedosham
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.preferencedosham === "string" && fullViewUser.preferencedosham.trim() !== ""
        ? fullViewUser.preferencedosham
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
  </span>
</div>


<div>
          <span className="font-semibold text-gray-600"> Preference Marrage Status:</span>{" "}
          <span className="text-black">
          {Array.isArray(fullViewUser.PreferenceMaritalStatus) && fullViewUser.PreferenceMaritalStatus.length > 0
      ? fullViewUser.PreferenceMaritalStatus
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.PreferenceMaritalStatus === "string" && fullViewUser.PreferenceMaritalStatus.trim() !== ""
        ? fullViewUser.PreferenceMaritalStatus
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
          </span>
        </div>  

        <div>
          <span className="font-semibold text-gray-600"> Preference Physical Status:</span>{" "}
          <span className="text-black"> {Array.isArray(fullViewUser.PreferencePhysicalStatus) && fullViewUser.PreferencePhysicalStatus.length > 0
      ? fullViewUser.PreferencePhysicalStatus
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.PreferencePhysicalStatus === "string" && fullViewUser.PreferencePhysicalStatus.trim() !== ""
        ? fullViewUser.PreferencePhysicalStatus
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}</span>
        </div>  
        <div className="mb-2">
  <span className="font-semibold text-gray-600">Preference Food:</span>
  <span className="text-black ml-2">
    {Array.isArray(fullViewUser.FoodType) && fullViewUser.FoodType.length > 0
      ? fullViewUser.FoodType
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.FoodType === "string" && fullViewUser.FoodType.trim() !== ""
        ? fullViewUser.FoodType
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}
  </span>
</div>


<div>
          <span className="font-semibold text-gray-600"> Preference Home:</span>{" "}
          <span className="text-black"> {Array.isArray(fullViewUser.HomeType) && fullViewUser.HomeType.length > 0
      ? fullViewUser.HomeType
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.HomeType === "string" && fullViewUser.HomeType.trim() !== ""
        ? fullViewUser.HomeType
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}</span>
        </div>  
        <div>
          <span className="font-semibold text-gray-600"> Preference Citizenship:</span>{" "}
          <span className="text-black"> {Array.isArray(fullViewUser.Citizenship) && fullViewUser.Citizenship.length > 0
      ? fullViewUser.Citizenship
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.Citizenship === "string" && fullViewUser.Citizenship.trim() !== ""
        ? fullViewUser.Citizenship
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}</span>
        </div>  

</div>
<div className="grid grid-cols-1 sm:grid-cols-1 gap-x-1 gap-y-1 mt-1 text-sm sm:text-base">
<div>

          <span className="font-semibold text-gray-600"> Preference Education :</span><br/>
          <span className="text-black"> {Array.isArray(fullViewUser.EducationType) && fullViewUser.EducationType.length > 0
      ? fullViewUser.EducationType
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.EducationType === "string" && fullViewUser.EducationType.trim() !== ""
        ? fullViewUser.EducationType
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}</span>
        </div>  
</div>
<div className='grid grid-cols-1 sm:grid-cols-3 gap-x-1 gap-y-1 mt-1 mr-2 text-sm sm:text-base'>
<div>
    <span className="font-semibold text-gray-600">Preference Age:</span><br />
    <span className="text-black">
      {(() => {
        let items = [];

        if (Array.isArray(fullViewUser.PreferenceAge)) {
          items = fullViewUser.PreferenceAge;
        } else if (typeof fullViewUser.PreferenceAge === "string" && fullViewUser.PreferenceAge.trim() !== "") {
          items = fullViewUser.PreferenceAge.split("to").map(item => item.trim());
        }

        if (items.length === 0) {
          return "N/A";
        }

        if (items.length === 1) {
          return items[0].charAt(0).toUpperCase() + items[0].slice(1).toLowerCase();
        }

        const first = items[0].charAt(0).toUpperCase() + items[0].slice(1).toLowerCase();
        const last = items[items.length - 1].charAt(0).toUpperCase() + items[items.length - 1].slice(1).toLowerCase();

        return `${first} - to - ${last}`;
      })()}
    </span>
  </div>

  <div>
    <span className="font-semibold text-gray-600">Preference Salary:</span><br />
    <span className="text-black">
      {(() => {
        let items = [];

        if (Array.isArray(fullViewUser.Salary)) {
          items = fullViewUser.Salary;
        } else if (typeof fullViewUser.Salary === "string" && fullViewUser.Salary.trim() !== "") {
          items = fullViewUser.Salary.split("to").map(item => item.trim());
        }

        if (items.length === 0) {
          return "N/A";
        }

        if (items.length === 1) {
          return items[0].charAt(0).toUpperCase() + items[0].slice(1).toLowerCase();
        }

        const first = items[0].charAt(0).toUpperCase() + items[0].slice(1).toLowerCase();
        const last = items[items.length - 1].charAt(0).toUpperCase() + items[items.length - 1].slice(1).toLowerCase();

        return `${first} - to - ${last}`;
      })()}
    </span>
  </div>
  <div>
    <span className="font-semibold text-gray-600">Preference Height:</span><br />
    <span className="text-black">
      {(() => {
        let items = [];

        if (Array.isArray(fullViewUser.PreferenceHeight)) {
          items = fullViewUser.PreferenceHeight;
        } else if (typeof fullViewUser.PreferenceHeight === "string" && fullViewUser.PreferenceHeight.trim() !== "") {
          items = fullViewUser.PreferenceHeight.split("to").map(item => item.trim());
        }

        if (items.length === 0) {
          return "N/A";
        }

        if (items.length === 1) {
          return items[0].charAt(0).toUpperCase() + items[0].slice(1).toLowerCase();
        }

        const first = items[0].charAt(0).toUpperCase() + items[0].slice(1).toLowerCase();
        const last = items[items.length - 1].charAt(0).toUpperCase() + items[items.length - 1].slice(1).toLowerCase();

        return `${first} - to - ${last}`;
      })()}
    </span>
  </div>
  </div>
<div className="grid grid-cols-1 sm:grid-cols-1 gap-x-1 gap-y-1 mt-1 text-sm sm:text-base">
<div>

          <span className="font-semibold text-gray-600"> Preference Occupation:</span><br/>
          <span className="text-black"> {Array.isArray(fullViewUser.Occupation) && fullViewUser.Occupation.length > 0
      ? fullViewUser.Occupation
          .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
          .join(", ")
      : typeof fullViewUser.Occupation === "string" && fullViewUser.Occupation.trim() !== ""
        ? fullViewUser.Occupation
            .split(",")
            .map((item) => item.trim())
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
            .join(", ")
        : "N/A"}</span>
        </div>  
</div>

<div className="grid grid-cols-1 sm:grid-cols-1 gap-x-1 gap-y-1 mt-1 text-sm sm:text-base">
 


</div>

<div className="grid grid-cols-1 sm:grid-cols-1 gap-x-2 gap-y-1 mt-1 text-sm sm:text-base">
 
</div>


        </div>
        
    
    </div>
  </div>
)}


  
      {isDeleteModalOpen && deleteUserId && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-center mb-4">Are you sure you want to delete this user?</h2>
            <div className="flex justify-between">
              <button
                onClick={closeDeleteModal}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                {actionLoadingId === deleteUserId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Registeruserdetails;
