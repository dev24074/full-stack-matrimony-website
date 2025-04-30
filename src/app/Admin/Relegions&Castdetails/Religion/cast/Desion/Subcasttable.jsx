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

const API_BASE = "/Admin/Api/ReligionAdd/subcatadd";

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
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="ReligionName"
          value={filters.ReligionName}
          onChange={handleInputChange}
          placeholder="Filter by Religion Name"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaUser className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="CastName"
          value={filters.CastName}
          onChange={handleInputChange}
          placeholder="Filter by Cast Name"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaIdBadge className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
      <div className="relative">
        <input
          style={{ color: 'black' }}
          type="text"
          name="SubCastName"
          value={filters.SubCastName}
          onChange={handleInputChange}
          placeholder="Filter by SubCast Name"
          className="w-full pl-10 p-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        />
        <FaPhone className="absolute left-3 top-3 text-orange-500 text-lg" />
      </div>
    </div>
  );
};

const SubCastTable = () => {
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setuserdata] = useState([]);
  const [formData, setFormData] = useState({
    subcastName: "",
    cast_id: "",
  });
  const [filters, setFilters] = useState({
    ReligionName: "",
    CastName: "",
    SubCastName: "",
  });
  const [religionDetails, setReligionDetails] = useState([]);

  // Handle row click (e.g., for row highlighting)
  const handleRowClick = (rowId) => {
    setActiveRowId(rowId !== activeRowId ? rowId : null);
  };

  // Toggle the add/edit modal
  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({
        id: row.id, 
        subcastName: row.subcastName || "",
        cast_id: row.cast_id || "", // Ensure cast_id is set
      });
    } else {
      setFormData({
        id: "", 
        subcastName: "",
        cast_id: "", // Reset cast_id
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
        ? `${API_BASE}/${formData.id}?id=${formData.id}`
        : API_BASE;
      const method = isEditMode ? "PUT" : "POST";

      const formDataToSend = new FormData();
      formDataToSend.append("subcastName", formData.subcastName);
      formDataToSend.append("cast_id", formData.cast_id); // Include cast_id
      if (isEditMode) {
        formDataToSend.append("id", formData.id);
      }

      const response = await fetch(url, {
        method,
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success(isEditMode ? "User updated successfully!" : "User added successfully!");
        toggleModal();
        fetchData();
      } else {
        toast.error("Failed to save user. Please try again.");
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
      const formDataToSend = new FormData();
      formDataToSend.append("id", deleteUserId); // Include the ID in the form data

      const response = await fetch(`${API_BASE}/id`, {
        method: "DELETE",
        body: formDataToSend,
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
      closeDeleteModal(); // Ensure the modal is closed after the operation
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
      setuserdata(json.data || []);
    } catch (err) {
      console.error("Failed to fetch data", err);
      toast.error("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  const Religiondata = async () => {
    try {
      const res = await fetch('/Admin/Api/ReligionAdd/Castadd');
      const json = await res.json();
      setReligionDetails(json.data || []);
    } catch (err) {
      console.error("Failed to fetch data", err);
      toast.error("Failed to load religion details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    Religiondata();
  }, []);

  useEffect(() => {
    console.log("Religion Details:", religionDetails);
  }, [religionDetails]);

  const filteredData = useMemo(() => {
    return userdata.filter((user) =>
      (user.ReligionName?.toLowerCase() || "").includes(filters.ReligionName.toLowerCase()) &&
      (user.castName?.toLowerCase() || "").includes(filters.CastName.toLowerCase()) &&
      (user.subcastName?.toLowerCase() || "").includes(filters.SubCastName.toLowerCase())
    );
  }, [userdata, filters]);

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">Subcast <span className="font-bold"></span></h2>
        <div className="flex flex-col md:flex-row gap-2">
          <button className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center justify-center">
            <FaFileExport className="mr-2" />
            Export to Excel
          </button>
          <button
            onClick={() => toggleModal(false)}
            className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center justify-center"
          >
            <FaPlus className="mr-2" />
            Add Subcast
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <FilterInputs filters={filters} setFilters={setFilters} />

      {/* Table for Desktop View */}
      <div className="table-container hidden md:block mt-4">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="px-4 py-2 text-left">S.No</th>
              <th className="px-4 py-2 text-left">Religion Name</th>
              <th className="px-4 py-2 text-left">Cast Name</th>
              <th className="px-4 py-2 text-left">SubCast Name</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((user, idx) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 text-black">{idx + 1}</td>
                <td className="px-4 py-2 text-black">
                  {user.ReligionName.charAt(0).toUpperCase() + user.ReligionName.slice(1)}
                </td>
                <td className="px-4 py-2 text-black">
                  {user.castName.charAt(0).toUpperCase() + user.castName.slice(1)}
                </td>
                <td className="px-4 py-2 text-black">
                  {user.subcastName.charAt(0).toUpperCase() + user.subcastName.slice(1)}
                </td>
                <td className="px-4 py-2 space-x-2">
                  <button onClick={() => toggleModal(true, user)}>
                    <GrEdit style={{ fontSize: '25px' }} className="text-orange-500" />
                  </button>
                  <button onClick={() => openDeleteModal(user.id)}>
                    <MdDelete style={{ fontSize: '25px' }} className="text-red-600" />
                  </button>
                  
                </td> 
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <div className="flex justify-between items-center px-4 py-3 text-sm text-gray-600">
        <div>Showing {filteredData.length} entries</div>
        <div className="flex space-x-1">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              className={`px-3 py-1 rounded ${num === 1 ? 'bg-orange-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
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
          {isEditMode ? "Edit Subcast" : "Add Subcast"}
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
              SubCast Name
            </label>
            <input
              type="text"
              name="subcastName"
              value={formData.subcastName}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="Enter Cast Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Religion
            </label>
            <select
              name="cast_id"
              value={formData.cast_id}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 text-black bg-white shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            >
              <option value="" className="text-black">Select Religion</option>
              {religionDetails.map((religion) => (
                <option key={religion.id} value={religion.id} className="text-black">
                  {religion.castName}
                </option>
              ))}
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
      
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4">
        <h3 className="text-xl font-semibold text-gray-800">Confirm Deletion</h3>
        <button onClick={closeDeleteModal} className="text-gray-500 hover:text-red-500 text-xl">
          <FaTimes />
        </button>
      </div>

      {/* Body */}
      <div className="text-gray-700 text-sm sm:text-base">
        Are you sure you want to delete this user? This action cannot be undone.
      </div>

      {/* Footer */}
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

export default SubCastTable;
