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

const API_BASE = "/Admin/Api/hobbiesmanagemern"; // Updated API base URL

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
      {/* Religion Name Filter */}
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="cartgory"
          value={filters.cartgory}
          onChange={handleInputChange}
          placeholder="Filter by cartgory Name"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaUser className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>

     
    </div>
  );
};

const hobbiesManagement = () => {
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setuserdata] = useState([]);
  const [formData, setFormData] = useState({
    cartgory: "",
    nameofhobbies: "",

  });
  const [filters, setFilters] = useState({
  
    cartgory: "",
    nameofhobbies:"",
  });
  const [religionDetails, setReligionDetails] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleRowClick = (rowId) => {
    setActiveRowId(rowId !== activeRowId ? rowId : null);
  };

  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({
        id: row.id, 
        cartgory: row.cartgory || "",
        nameofhobbies:row.nameofhobbies||"",
      
      });
    } else {
      setFormData({
        id: "", 
        cartgory: "",
        nameofhobbies:"",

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
      const url = isEditMode ? `${API_BASE}/${formData.id}` : API_BASE;
      const method = isEditMode ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: formData.id,
          cartgory: formData.cartgory,
          nameofhobbies: formData.nameofhobbies,
        }),
      });

      if (response.ok) {
        toast.success(isEditMode ? "Hobby updated successfully!" : "Hobby added successfully!");
        toggleModal();
        fetchData();
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to save hobby. Please try again.");
      }
    } catch (err) {
      console.error("Error saving hobby:", err);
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
      const response = await fetch(`${API_BASE}/${deleteUserId}?id=${deleteUserId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Hobby deleted successfully!");
        fetchData();
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to delete hobby. Please try again.");
      }
    } catch (err) {
      console.error("Error deleting hobby:", err);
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
      toast.error("Failed to load hobbies.");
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
      (user.cartgory?.toString().toLowerCase() || "").includes(filters.cartgory.toLowerCase()) &&
      (user.nameofhobbies?.toString().toLowerCase() || "").includes(filters.nameofhobbies.toLowerCase())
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
      cartgory: user.cartgory,
      nameofhobbies:user.nameofhobbies,
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Hobbies Data");
    XLSX.writeFile(workbook, "Hobbies.xlsx");
  };

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">Hobbies <span className="font-bold">Management</span></h2>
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
            Add Hobbies
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <FilterInputs filters={filters} setFilters={setFilters} />

      <div className="table-container mt-4">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="px-4 py-2 text-left">S.No</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-left">Hobby Name</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((user, idx) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 text-black">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                  <td className="px-4 py-2 text-black">{user.cartgory}</td>
                  <td className="px-4 py-2 text-black">{user.nameofhobbies}</td>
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
          {isEditMode ?"Edit Hobby" : "Add Hobby"}
        </h2>
        <button
          onClick={() => toggleModal()}
          className="text-gray-500 hover:text-red-500 text-xl"
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          
          {/* Category Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              name="cartgory"
              value={formData.cartgory}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="Enter Category"
            />
          </div>

          {/* Hobby Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hobby Name
            </label>
            <input
              type="text"
              name="nameofhobbies"
              value={formData.nameofhobbies}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="Enter Hobby Name"
            />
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

export default hobbiesManagement;
