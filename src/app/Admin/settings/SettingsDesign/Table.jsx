'use client';
import { useEffect, useState } from 'react';
import { FaPlus, FaFileExport, FaCog, FaTimes } from 'react-icons/fa';
import { FaToggleOff, FaToggleOn } from 'react-icons/fa6';
import { GrEdit } from 'react-icons/gr';
import { MdDelete } from 'react-icons/md';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_BASE = "/Admin/Api/Settings";

const statusColor = {
  Active: 'text-green-600',
  Suspended: 'text-red-600',
  Inactive: 'text-yellow-500',
};

const TableDesign = () => {
  // State for the modal and rows
  const [activeRowId, setActiveRowId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [userdata, setUserdata] = useState([]);

  // Initial form data including extra fields for settings
  const initialFormState = {
    id: "",
    name: "",
    email: "",
    password: "",
    number: "",
    AdminUserype: "",
    LoginID:"",
    Address: "",
    state: "",
    City: "",
    Website: "",
    Abouttext: "",
    logoimage: null, // File upload field
  };

  const [formData, setFormData] = useState(initialFormState);

  // Handler to set the active table row (if needed for additional styles)
  const handleRowClick = (rowId) => {
    setActiveRowId(rowId !== activeRowId ? rowId : null);
  };

  // Toggle modal. In edit mode the modal receives row data; else it resets to initial values.
  const toggleModal = (editMode = false, row = null) => {
    setIsEditMode(editMode);
    if (editMode && row) {
      setFormData({
        id: row.id || "",
        name: row.name || "",
        email: row.email || "",
        password: row.password || "",
        number: row.number || "",
        LoginID:"",
        AdminUserype: row.AdminUserype || "",
        Address: row.Address || "",
        state: row.state || "",
        City: row.City || "",
        Website: row.Website || "",
        Abouttext: row.Abouttext || "",
        logoimage: null,
      });
    } else {
      setFormData(initialFormState);
    }
    setIsModalOpen(!isModalOpen);
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      logoimage: file,
    }));
  };

  // Submit handler for the form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isEditMode
        ? `${API_BASE}/${formData.id}?id=${formData.id}`
        : API_BASE;
      const method = isEditMode ? "PUT" : "POST";

      // Use FormData for file uploads
      const formDataPayload = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          formDataPayload.append(key, formData[key]);
        }
      });

      const response = await fetch(url, {
        method,
        body: formDataPayload, // No need for Content-Type; fetch sets it automatically for FormData
      });

      if (response.ok) {
        toast.success(isEditMode ? "Settings updated successfully!" : "Settings added successfully!");
        toggleModal();
        fetchData();
      } else {
        toast.error("Failed to save settings. Please try again.");
      }
    } catch (err) {
      console.error("Error saving settings:", err);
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
    setLoading(true);
    try {
      const res = await fetch('/Admin/Api/Uerdetails');
      const json = await res.json();
      setUserdata(json.data || []);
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
//   API_BASE
const [GetSettings,SetSettings]=useState([])
const Getsettingdata = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE);
      const json = await res.json();
      SetSettings(json.data || []);
    } catch (err) {
      console.error("Failed to fetch data", err);
      toast.error("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    Getsettingdata();
  }, []);

  console.log("Setting Detailsssdd", GetSettings);

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">
          User <span className="font-bold">Management</span>
        </h2>
        <div className="flex flex-col md:flex-row gap-2">
          <button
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
            Add New User
          </button>
        </div>
      </div>

     
      <div className="hidden md:block mt-4">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="px-4 py-2 text-left">S.No</th>
                <th className="px-4 py-2 text-left">User Login Id</th>
                <th className="px-4 py-2 text-left">User Name</th>
                <th className="px-4 py-2 text-left">Password</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Role</th>
                <th className="px-4 py-2 text-left">Add Settings </th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Mobile Number</th>
                <th className="px-4 py-2 text-left"></th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {userdata.map((user, idx) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 text-black">{idx + 1}</td>
                  <td className="px-4 py-2 text-black">{user.registernumber}</td>
                  <td className="px-4 py-2 text-black">{user.name}</td>
                  <td className="px-4 py-2 text-black">{user.password}</td>
                  <td className="px-4 py-2 text-black">{user.email}</td>
                  <td className="px-4 py-2 text-black">{user.role}</td>
                  <td className="px-4 py-2 text-black">

    <button
              onClick={() => toggleModal(false)}
              className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center justify-center"
            >
              <FaPlus className="mr-2"  />
              Add New User
            </button>

            {isModalOpen && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-30 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8 w-full max-w-2xl overflow-hidden">
              <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-black">
                {isEditMode ? "Edit Settings" : "Add Settings"}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <input
                      style={{ color: "black" }}
                      type="text"
                      name="Address"
                      value={formData.Address}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                      placeholder="Enter Address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">State</label>
                    <input
                      style={{ color: "black" }}
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                      placeholder="Enter State"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <input
                      style={{ color: "black" }}
                      type="text"
                      name="City"
                      value={formData.City}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                      placeholder="Enter City"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Website</label>
                    <input
                      style={{ color: "black" }}
                      type="text"
                      name="Website"
                      value={formData.Website}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                      placeholder="Enter Website"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">About</label>
                    <textarea
                      style={{ color: "black" }}
                      name="Abouttext"
                      value={formData.Abouttext}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                      placeholder="Enter About Text"
                    />
                  </div>
                  <div className="md:col-span-2" style={{color:'black'}}>
                    <label className=" text-sm font-medium text-gray-700">Upload Logo</label>
                    <input style={{color:"black"}}
                      type="file"
                      name="logoimage"
                      onChange={handleFileChange}
                      required
                      className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                    />
                  </div>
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

                  </td>
                  
                
                  <td className="px-4 py-2 text-black">{user.userstatus}</td>
                  <td className="px-4 py-2 text-black">{user.mobilenumber}</td>
                  <td className="px-4 py-2">
                    <span className={`flex items-center space-x-2 ${statusColor[user.status]}`}>
                      <span className="w-2 h-2 rounded-full bg-current"></span>
                      <span>{user.status}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    <button onClick={() => toggleModal(true, GetSettings)}>
                      <GrEdit style={{ fontSize: "30px", color: "gray" }} title="Edit" />
                    </button>
                    
                    <button onClick={() => openDeleteModal(GetSettings.id)} disabled={actionLoadingId === user.id}>
                      <MdDelete
                        style={{
                          fontSize: "30px",
                          color: actionLoadingId === GetSettings.id ? "gray" : "black",
                        }}
                        title="Delete"
                      />
                    </button>
                    <button style={{ fontSize: '30px' }}>
                      {GetSettings.userstatus === "Active" ? (
                        <FaToggleOn
                          style={{ fontSize: "30px", color: "green", cursor: "pointer" }}
                          onClick={() => toggleAccountStatus(GetSettings.id, "Inactive")}
                          title="Click to deactivate"
                        />
                      ) : (
                        <FaToggleOff
                          style={{ fontSize: "30px", color: "gray", cursor: "pointer" }}
                          onClick={() => toggleAccountStatus(GetSettings.id, "Active")}
                          title="Click to activate"
                        />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

   \
      <div className="md:hidden mt-4 space-y-4">
        {userdata.map((user, idx) => (
          <div key={user.id} className="border rounded-lg p-4 shadow-sm space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">#{idx + 1}</span>
              <div className="flex gap-2">
                <button onClick={() => toggleModal(true, user)} className="text-orange-600 hover:text-orange-800" title="Edit">
                  <FaCog />
                </button>
                <button onClick={() => openDeleteModal(user.id)} className="text-red-600 hover:text-red-800" title="Delete">
                  <FaTimes />
                </button>
              </div>
            </div>
            <div><strong>Role:</strong> {user.AdminUserype}</div>
            <div><strong>Email:</strong> {user.email}</div>
            <div>
              <strong>Status:</strong>
              <span className={`inline-flex items-center space-x-2 ${statusColor[user.status]}`}>
                <span className="w-2 h-2 rounded-full bg-current"></span>
                <span>{user.status}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center px-4 py-3 text-sm text-gray-600">
        <div>Showing {userdata.length} entries</div>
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
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-30 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8 w-full max-w-2xl overflow-hidden">
            <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-black">
              {isEditMode ? "Edit Settings" : "Add Settings"}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <input
                    style={{ color: "black" }}
                    type="text"
                    name="Address"
                    value={formData.Address}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                    placeholder="Enter Address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">State</label>
                  <input
                    style={{ color: "black" }}
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                    placeholder="Enter State"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">City</label>
                  <input
                    style={{ color: "black" }}
                    type="text"
                    name="City"
                    value={formData.City}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                    placeholder="Enter City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Website</label>
                  <input
                    style={{ color: "black" }}
                    type="text"
                    name="Website"
                    value={formData.Website}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                    placeholder="Enter Website"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">About</label>
                  <textarea
                    style={{ color: "black" }}
                    name="Abouttext"
                    value={formData.Abouttext}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
                    placeholder="Enter About Text"
                  />
                </div>
                <div className="md:col-span-2">
  <label className="text-sm font-medium text-gray-700" style={{ color: "black" }}>Upload Logo</label>
  <input
    type="file"
    name="logoimage"
    onChange={handleFileChange}
    required
    className="mt-1 w-full p-2 sm:p-3 border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-red-500"
    style={{ color: "black" }}
  />
</div>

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

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-sm animate-fade-in">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800">
              Confirm Delete
            </h2>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Are you sure you want to delete this user? This action cannot be undone.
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
                className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
                  actionLoadingId === deleteUserId
                    ? "bg-red-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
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

export default TableDesign;
