'use client';
import { useEffect, useState, useMemo } from 'react';
import { FaPlus, FaFileExport, FaCog, FaTimes } from 'react-icons/fa';
import { FaToggleOff, FaToggleOn } from 'react-icons/fa6';
import { GrEdit } from 'react-icons/gr';
import { MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { FaUser, FaPhone, FaIdBadge } from 'react-icons/fa';
import * as XLSX from 'xlsx';

const API_BASE = "/Admin/Api/rassiandnakkstramatchapi";

const statusColor = {
  Active: 'text-green-600',
  Suspended: 'text-red-600',
  Inactive: 'text-yellow-500',
};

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
          name="rassi"
          value={filters.rassi}
          onChange={handleInputChange}
          placeholder="Filter by rassi Name"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaUser className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>

     
    </div>
  );
};

const DoshamTable = () => {
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setuserdata] = useState([]);
  const [formData, setFormData] = useState({
    rassi: "",
    nakkstra: "",
    Boys: "false",
    Girls: "false",
  });
  const [filters, setFilters] = useState({
  
    rassi: "",
  });
  const [religionDetails, setReligionDetails] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [GetRassidetails, setGetRassidetails] = useState([]);
  const [GetNakstar, setGetNakstar] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await fetch("/Admin/Api/menudetails");
        const result = await response.json();

 const cast = result?.rassi?.map(item => item.Rassi) || [];      
   const subcast = result?.nakshatras?.map(item => item.name) || [];
        setGetRassidetails(cast);
        setGetNakstar(subcast);
      } catch (err) {
        console.error("Failed to fetch Rassi or Nakshatra details", err);
        toast.error("Failed to load Rassi or Nakshatra details. Please try again.");
      }
    };
    fetchDetails();
  }, []);
  console.log(GetRassidetails);
  

  const handleRowClick = (rowId) => {
    setActiveRowId(rowId !== activeRowId ? rowId : null);
  };

  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({
        id: row.id, 
        rassi: row.rassi || "",
        nakkstra: row.nakkstra || "",
        Boys: row.Boys || "false",
        Girls: row.Girls || "false",
      });
    } else {
      setFormData({
        id: "", 
        rassi: "",
        nakkstra: "",
        Boys: "false",
        Girls: "false",
      });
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
      const url = isEditMode
        ? `${API_BASE}/${formData.id}`
        : API_BASE;
      const method = isEditMode ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
            rassi: formData.rassi,
            nakkstra: formData.nakkstra,
            Boys: formData.Boys,
            Girls: formData.Girls,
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
      const res = await fetch(API_BASE);
      const json = await res.json();
      console.log(json); // See the actual structure here
  
      setuserdata(json || []);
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
  console.log("Data",userdata);
  

  const filteredData = useMemo(() => {
    return userdata.filter((user) =>
    
      (user.rassi?.toLowerCase?.() || "").includes(filters.rassi.toLowerCase())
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
      rassi: user.rassi,
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dosham Data");
    XLSX.writeFile(workbook, "DoshamData.xlsx");
  };

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">Dosham <span className="font-bold">Management</span></h2>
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
            Add Dosham 
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <FilterInputs filters={filters} setFilters={setFilters} />

      <div className="table-container mt-4 overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="px-4 py-2 text-left">S.No</th>
              <th className="px-4 py-2 text-left">Rassi</th>
              <th className="px-4 py-2 text-left">Nakshatra </th>
              <th className="px-4 py-2 text-left">Boys </th>
              <th className="px-4 py-2 text-left">Girls </th>

              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((user, idx) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 text-black">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                <td className="px-4 py-2 text-black">
                  {user.rassi.charAt(0).toUpperCase() + user.rassi.slice(1)}
                </td>
                <td className="px-4 py-2 text-black">
                  {user.nakkstra.charAt(0).toUpperCase() + user.nakkstra.slice(1)}
                </td>
                <td className="px-4 py-2 text-black">
  {user.Boys === "true" ? "✅" : "❌"}
</td>
<td className="px-4 py-2 text-black">
  {user.Girls === "true" ? "✅" : "❌"}
</td>

                <td className="px-4 py-2 space-x-2">
                  <button onClick={() => toggleModal(true, user)}>
                    <GrEdit style={{ fontSize: '30px' }} className="text-orange-500" />
                  </button>
                  <button onClick={() => openDeleteModal(user.id)}>
                    <MdDelete style={{ fontSize: '30px' }} className="text-red-600" />
                  </button>
                  
                </td>
              </tr>
            ))}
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
          {isEditMode ? "Edit Dosham" : "Add Dosham"}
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
          
          {/* Cast Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
Rassi:            </label>
            <select
              name="rassi"
              value={formData.rassi}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nakshatra:
            </label>
            <select
              name="nakkstra"
              value={formData.nakkstra}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Boys:
            </label>
            <select
              name="Boys"
              value={formData.Boys}
              onChange={handleInputChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            >
              <option value="true">Yes</option>                 
              <option value="false">No</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Girls:
            </label>
            <select
              name="Girls"
              value={formData.Girls}
              onChange={handleInputChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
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

    </div>
  );
};

export default DoshamTable;
