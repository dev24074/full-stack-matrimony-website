"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import jwt_decode from "jsonwebtoken";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Familyrelationship() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    familystatus: "",
    familyvalue: "",
    familytype: "",
    fathername: "",
    mothername: "",
    occupation: "",
    sibling: "",
    siblingmaragedetails: "",
  });

  const [Rigsternumber, setRegisterNumber] = useState("");
  const [getFamilytype, setfamilytype] = useState([]);
  const [GetFamilyvalue, SetFamilyType] = useState([]);
  const [GetFamilystatus, SetFamilystatus] = useState([]);

  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        if (!token) return;

        const decodedToken = jwt_decode.decode(token);
        if (decodedToken?.Rigsternumber) {
          setRegisterNumber(decodedToken.Rigsternumber);
        }
      } catch (error) {
        console.error("Error decoding JWT token:", error);
      }
    };

    fetchRegisterNumber();
  }, []);

  useEffect(() => {
    const fetchFamilyType = async () => {
      try {
        const response = await fetch("/Admin/Api/Familydetails/Familytype");
        const result = await response.json();
        const types = result?.map((item) => item.FamilyType) || [];
        setfamilytype(types);
      } catch (error) {
        console.error("Error fetching family types:", error);
      }
    };

    fetchFamilyType();
  }, []);

  useEffect(() => {
    const fetchFamilyValue = async () => {
      try {
        const response = await fetch("/Admin/Api/Familydetails/Familystatus");
        const result = await response.json();
        const values = result?.map((item) => item.FamilyType) || [];
        SetFamilyType(values);
      } catch (error) {
        console.error("Error fetching family values:", error);
      }
    };

    fetchFamilyValue();
  }, []);

  useEffect(() => {
    const fetchFamilyStatus = async () => {
      try {
        const response = await fetch("/Admin/Api/Familydetails/FamilyValue");
        const result = await response.json();
        const statuses = result?.map((item) => item.FamilyValue) || [];
        SetFamilystatus(statuses);
      } catch (error) {
        console.error("Error fetching family statuses:", error);
      }
    };

    fetchFamilyStatus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });

    if (!Rigsternumber) {
      toast.error("Register number is required");
      return;
    }
    formDataToSend.append("Rigsternumber", Rigsternumber);

    try {
      const response = await fetch("/api/family", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Form Submitted Successfully!");
        router.push("/Register/Education");
      } else {
        toast.error("Error: " + result.error);
      }
    } catch (error) {
      toast.error("Failed to submit data: " + error.message);
    }
  };

  return (
    <section className="bg-gradient-to-br from-orange-200 to-orange-300 min-h-screen p-0">
   
      <ToastContainer />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-orange-200">
          <div className="flex items-center justify-between pb-6 border-b border-orange-300">
            <h2 className="text-3xl font-extrabold text-orange-700">User Family Information</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8 mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Family Status */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Family Status
                </label>
                <select
                  name="familystatus"
                  value={formData.familystatus}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="">Select Family Status</option>
                  {getFamilytype.map((type, index) => (
                    <option key={index} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Family Value */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Family Value
                </label>
                <select
                  name="familyvalue"
                  value={formData.familyvalue}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="">Select Family Value</option>
                  {GetFamilyvalue.map((value, index) => (
                    <option key={index} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              {/* Family Type */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Family Type
                </label>
                <select
                  name="familytype"
                  value={formData.familytype}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="">Select Family Type</option>
                  {GetFamilystatus.map((status, index) => (
                    <option key={index} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Father Name */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Father Name
                </label>
                <input
                  type="text"
                  name="fathername"
                  value={formData.fathername}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                />
              </div>

              {/* Mother Name */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Mother Name
                </label>
                <input
                  type="text"
                  name="mothername"
                  value={formData.mothername}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                />
              </div>

              {/* Father Occupation */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Father Occupation
                </label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                />
              </div>

              {/* Sibling */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Sibling
                </label>
                <input
                  type="text"
                  name="sibling"
                  value={formData.sibling}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                />
              </div>

              {/* Sibling Marriage Details */}
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Sibling Marriage Details
                </label>
                <input
                  type="text"
                  name="siblingmaragedetails"
                  value={formData.siblingmaragedetails}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                />
              </div>
            </div>
            <div className="text-center pt-6">
              <button
                type="submit"
                className="px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg shadow-lg transition duration-300"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
