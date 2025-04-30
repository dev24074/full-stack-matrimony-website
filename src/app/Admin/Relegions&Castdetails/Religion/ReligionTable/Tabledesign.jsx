'use client';
import { useEffect, useState, useMemo } from 'react';
import { FaPlus, FaFileExport, FaCog, FaTimes } from 'react-icons/fa';
import { FaToggleOff, FaToggleOn } from 'react-icons/fa6';
import { GrEdit } from 'react-icons/gr';
import { MdDelete } from 'react-icons/md';
import { toast   } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { FaUser, FaPhone, FaIdBadge } from 'react-icons/fa'
const API_BASE = "/Admin/Api/ReligionAdd";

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
    <div className="mt-6 grid grid-cols-6 gap-4">
      {/* Religion Name Filter */}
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
    </div>
  );
};

const TableDesign = () => {
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setuserdata] = useState([]);
  const [formData, setFormData] = useState({
    ReligionName:"",
  });
  const [filters, setFilters] = useState({
    ReligionName:"",
  });

 
  const handleRowClick = (rowId) => {
    setActiveRowId(rowId !== activeRowId ? rowId : null);
  };

  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({
        id: row.id, // Ensure 'id' is included when editing
        ReligionName: row.ReligionName || "",
      });
    } else {
      setFormData({
        id: "", // Reset 'id' when adding a new user
        ReligionName: "",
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
      formDataToSend.append("ReligionName", formData.ReligionName);
      if (isEditMode) {
        formDataToSend.append("id", formData.id); // Ensure 'id' is included in edit mode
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
      const response = await fetch(`${API_BASE}/id?id=${deleteUserId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("User deleted successfully!");
        fetchData();
      } else {
        toast.error("Failed to delete user. Please try again.");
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
      setuserdata(json.data || []);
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
      (user.ReligionName?.toLowerCase() || "").includes(filters.ReligionName.toLowerCase())
    );
  }, [userdata, filters]);

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">Religion <span className="font-bold"></span></h2>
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
            Add  Religion
          </button>
        </div>
      </div>

      {/* Add FilterInputs */}
      <FilterInputs filters={filters} setFilters={setFilters} />

     
      <div className="table-container hidden md:block mt-4">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="px-4 py-2 text-left">S.No</th>
                         <th className="px-4 py-2 text-left">Religion Name</th>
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
                <td className="px-4 py-2 space-x-2">
                  <button onClick={() => toggleModal(true, user)}>
                    <GrEdit style={{ fontSize: "30px", color: "gray" }} />
                  </button>
                  <button
                    onClick={() => openDeleteModal(user.id)}
                    disabled={actionLoadingId === user.id}
                  >
                    <MdDelete
                      style={{
                        fontSize: "30px",
                        color: actionLoadingId === user.id ? "gray" : "black",
                      }}
                    />
                  </button>
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <div className="md:hidden mt-4 space-y-4">
        {filteredData.map((user, idx) => (
          <div key={user.id} className="border rounded-lg p-4 shadow-sm space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">#{idx + 1}</span>
              <div className="flex gap-2">
                <button onClick={() => toggleModal(true, user)} className="text-orange-600 hover:text-orange-800">
                  <FaCog />
                </button>
                <button onClick={() => openDeleteModal(user.id)} className="text-red-600 hover:text-red-800">
                  <FaTimes />
                </button>
              </div>
            </div>
            <div><strong>Religion Name:</strong> {user.ReligionName}</div>
          </div>
        ))}
      </div>


      <div className="flex justify-between items-center px-4 py-3 text-sm text-gray-600">
        <div>Showing {userdata.length} Entries</div>
        <div className="flex space-x-1">
          {[1, 2, 3].map((num) => (
            <button key={num} className={`px-3 py-1 rounded ${num === 1 ? 'bg-orange-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-30 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8 w-full max-w-2xl overflow-hidden">
            <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-black">
              {isEditMode ? "Edit Management User" : "Add Management User"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {["ReligionName"].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">{field}</label>
                    <input
                      style={{ color: "black" }}
                      type={field === "password" ? "password" : "text"}
                      name={field}
                      value={formData[field]}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                      placeholder={`Enter ${field}`}
                    />
                  </div>
                ))}
    
              </div>

              <div className="flex justify-end mt-6 space-x-2 sm:space-x-4">
                <button
                  type="button"
                  className="bg-gray-300 text-gray-700 py-2 px-4 sm:px-6 rounded-lg hover:bg-gray-400"
                  onClick={() => toggleModal()}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-red-600 text-white py-2 px-4 sm:px-6 rounded-lg hover:bg-red-700"
                >
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

{isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-sm animate-fade-in">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800">
              Confirm Delete
            </h2>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Are you sure you want to delete this user? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 text-sm font-medium bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={actionLoadingId === deleteUserId}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition
            ${
              actionLoadingId === deleteUserId
                ? "bg-red-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700 text-white"
            }
          `}
              >
                {actionLoadingId === deleteUserId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
            
      <style jsx>{`
        @media (max-width: 768px) {
          .table-container {
            overflow-x: auto;
          }

          table {
            width: 100%;
            font-size: 12px;
          }

          th, td {
            padding: 8px;
          }

          th {
            font-size: 14px;
          }
        }
      `}</style>

    </div>
  );
};

export default TableDesign;
