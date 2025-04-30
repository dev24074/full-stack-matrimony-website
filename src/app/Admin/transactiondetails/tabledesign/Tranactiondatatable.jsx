'use client';
import { useEffect, useState, useMemo } from 'react';
import { FaPlus, FaFileExport, FaUser } from 'react-icons/fa';
import { FaEye } from 'react-icons/fa6';
import { GrEdit } from 'react-icons/gr';
import { MdDelete } from 'react-icons/md';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import * as XLSX from 'xlsx';

const API_BASE = "/Admin/Api/tranactionapi";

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

const TransactionDetails = () => {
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
      firstname: user.firstname,
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "User Data");
    XLSX.writeFile(workbook, "UserData.xlsx");
  };

  return (
    <div className="bg-white shadow-lg rounded-md overflow-hidden p-4 relative">
      <ToastContainer position="bottom-left" autoClose={3000} hideProgressBar />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-orange-500 text-white rounded-t-md">
        <h2 className="text-xl font-semibold">User Tranasaction <span className="font-bold">Management</span></h2>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={exportToExcel} className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center">
            <FaFileExport className="mr-2" /> Export to Excel
          </button>
          <button onClick={() => toggleModal(false)} className="bg-white text-orange-600 px-4 py-2 rounded shadow flex items-center">
            <FaPlus className="mr-2" /> Add New User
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
                <th className="px-4 py-2 text-left">Firstname</th>
                <th className="px-4 py-2 text-left">Package Type</th>
                <th className="px-4 py-2 text-left">Mobile Number</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Package Status</th>
                <th className="px-4 py-2 text-left">Payment Status</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((user, idx) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 text-black">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                  <td className="px-4 py-2 text-black">{user.RegisterNumber}</td>
                  <td className="px-4 py-2 text-black">{user.firstname}</td>
                  <td className="px-4 py-2 text-black">{user.productinfo}</td>
                  <td className="px-4 py-2 text-black">{user.phone}</td>
                  <td className="px-4 py-2 text-black">{user.email}</td>
                  <td className="px-4 py-2 text-black">
  <div>
    <span
      style={{
        color:
          user.userPaymentStatus?.toLowerCase() === "active"
            ? "green"
            : user.userPaymentStatus?.toLowerCase() === "inactive"
            ? "red"
            : "black",
        fontWeight: "bold",
        textTransform: "capitalize",
      }}
    >
      {user.userPaymentStatus || "N/A"}
    </span>
  </div>
</td>

<td className="px-4 py-2">
  <span
    className={`px-2 py-1 text-sm font-medium rounded-full 
      ${user.status === 'Success' ? 'bg-green-100 text-green-700' : 
        user.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' : 
        'bg-gray-100 text-gray-700'}`}
  >
    {user.status}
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

      {/* Full View Modal */}
      {isFullViewModalOpen && fullViewUser && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b pb-4">
              <h2 className="text-2xl font-bold text-gray-800">User Full Details</h2>
              <button
                onClick={toggleFullViewModal}
                className="text-gray-500 hover:text-red-500 text-2xl font-bold"
              >
                &times;
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-4 mt-6 text-sm sm:text-base">
            <div><span className="font-semibold text-gray-600">Register Number:</span> <span style={{ color: 'black' }}>{fullViewUser.RegisterNumber || "N/A"}</span></div>

              <div><span className="font-semibold text-gray-600">Tranaction Id:</span> <span style={{ color: 'black' }}>{fullViewUser.txnid || "N/A"}</span></div>
              <div><span className="font-semibold text-gray-600">Amount:</span> <span style={{ color: 'black' }}>{fullViewUser.amount || "N/A"}</span></div>
              <div><span className="font-semibold text-gray-600">Email:</span> <span style={{ color: 'black' }}>{fullViewUser.email || "N/A"}</span></div>
              <div><span className="font-semibold text-gray-600">Mobile Number:</span> <span style={{ color: 'black' }}>{fullViewUser.phone || "N/A"}</span></div>
              <div><span className="font-semibold text-gray-600">Package Type:</span> <span style={{ color: 'black' }}>{fullViewUser.productinfo || "N/A"}</span></div>
              <div>
  <span className="font-semibold text-gray-600">Payment Status: </span>
  <span
    style={{
      color:
        fullViewUser.userPaymentStatus?.toLowerCase() === "active"
          ? "green"
          : fullViewUser.userPaymentStatus?.toLowerCase() === "inactive"
          ? "red"
          : "black",
      fontWeight: "bold",
      textTransform: "capitalize",
    }}
  >
    {fullViewUser.userPaymentStatus || "N/A"}
  </span>
</div>
           <div>
           <span className="font-semibold text-gray-600">Payment Status:</span>             <span
    className={`px-2 py-1 text-sm font-medium rounded-full 
      ${fullViewUser.status === 'Success' ? 'bg-green-100 text-green-700' : 
        fullViewUser.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' : 
        'bg-gray-100 text-gray-700'}`}
  >
    {fullViewUser.status}
  </span>
            </div>   
              <div>
  <span className="font-semibold text-gray-600">Expired Date:</span>{" "}
  <span style={{ color: "black" }}>
    {fullViewUser.expireddate
      ? new Date(fullViewUser.expireddate).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
        })
      : "N/A"}
  </span>
</div>
              <div><span className="font-semibold text-gray-600">Mobile:</span> <span style={{ color: 'black' }}>{fullViewUser.phone || "N/A"}</span></div>
            </div>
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

export default TransactionDetails;
