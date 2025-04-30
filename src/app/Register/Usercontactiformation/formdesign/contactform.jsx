"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import jwt_decode from "jsonwebtoken";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Contactformdesign() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    contact_person_name: "",
    convenient_name: "",
    convenient_time: "",
    contact_number: "",
    street: "",
    city: "",
    country: "",
    pincode: "",
  });
  const [Rigsternumber, setRegisterNumber] = useState("");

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("Rigsternumber", Rigsternumber);
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Form Submitted Successfully!");
        router.push("/Register/Aboutme");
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
            <h2 className="text-3xl font-extrabold text-orange-700">User Contact Information</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8 mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div hidden>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Register Number
                </label>
                <input
                  type="text"
                  name="Rigsternumber"
                  value={Rigsternumber}
                  readOnly
                  className="w-full px-3 py-3 bg-gray-200 rounded text-sm shadow focus:outline-none"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Contact Person Name
                </label>
                <input
                  type="text"
                  name="contact_person_name"
                  value={formData.contact_person_name}
                  onChange={handleChange}
                  required
                  placeholder="Enter Contact Person Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Marriage Person Name
                </label>
                <input
                  type="text"
                  name="convenient_name"
                  value={formData.convenient_name}
                  onChange={handleChange}
                  required
                  placeholder="Enter Marriage Person Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Contact Number
                </label>
                <input
                  type="number"
                  name="contact_number"
                  value={formData.contact_number}
                  onChange={handleChange}
                  required
                  placeholder="Enter Contact Number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Convenient Time
                </label>
                <input
                  type="text"
                  name="convenient_time"
                  value={formData.convenient_time}
                  onChange={handleChange}
                  required
                  placeholder="Enter convenient time"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Street Name
                </label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  required
                  placeholder="Enter street name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="Enter city"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  placeholder="Enter country"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block  text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                  Pincode
                </label>
                <input
                  type="number"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  placeholder="Enter pincode"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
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
