"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import jwt_decode from "jsonwebtoken";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Educationdesign() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    Higher_education: "",
    employee_type: "",
    employee_company_details: "",
    additionaldegree: "",
    money_type: "",
    salary_duration: "",
    country: "",
    city: "",
    citizenship: "",
    workname: "",
  });

  const countries = [
    { code: "AF", name: "Afghanistan" },
    { code: "AL", name: "Albania" },
    { code: "DZ", name: "Algeria" },
    { code: "AD", name: "Andorra" },  
    { code: "AO", name: "Angola" },
    { code: "AR", name: "Argentina" },
    { code: "AM", name: "Armenia" },
    { code: "AU", name: "Australia" },
    { code: "AT", name: "Austria" },
    { code: "AZ", name: "Azerbaijan" },
    { code: "BH", name: "Bahrain" },
    { code: "BD", name: "Bangladesh" },
    { code: "BY", name: "Belarus" },
    { code: "BE", name: "Belgium" },
    { code: "BZ", name: "Belize" },
    { code: "BJ", name: "Benin" },
    { code: "BT", name: "Bhutan" },
    { code: "BR", name: "Brazil" },
    { code: "CA", name: "Canada" },
    { code: "CN", name: "China" },
    { code: "IN", name: "India" },
    { code: "JP", name: "Japan" },
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
  ];

  const [Rigsternumber, setRegisterNumber] = useState("");
  const [getanualdetails, setannualdeatiks] = useState([]);
  useEffect(() => {
    const fetchannualincome = async () => {
      try {
        const response = await fetch("/Admin/Api/Professional/AnualIncome");
        const result = await response.json();
        const languages = result?.map((item) => item.Amount) || [];
        setannualdeatiks(languages);
      } catch (error) {
        console.error("Error fetching dosham:", error);
      }
    };

    fetchannualincome();
  }, []);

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

    if (name === "religion") {
      setFormData((prev) => ({ ...prev, cast: "", subcast: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("Rigsternumber", Rigsternumber);
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });

    try {
      const response = await fetch("/api/persondetailsemp", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Form Submitted Successfully!");
        router.push("/Register/Usercontactiformation");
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
            <h2 className="text-3xl font-extrabold text-orange-700">User Education Information</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8 mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                Higher Education
                </label>
                <input
                  type="text"
                  name="Higher_education"
                  value={formData.Higher_education}
                  onChange={handleChange}
                  required
                  placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Additional Degree
                </label>
                <input
                  type="text"
                  name="additionaldegree"
                  value={formData.additionaldegree}
                  onChange={handleChange}
                  required
                  placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                />
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Employee Type
                </label>
                <select
                  name="employee_type"
                  value={formData.employee_type}
                  onChange={handleChange}
                  required
                  placeholder="Enter employee Type"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                >
                  <option value="Not accepted">Select Office Type</option>
                  <option value="Government/PSU">Government/PSU</option>
                  <option value="Private">Private</option>
                  <option value="Business">Business</option>
                  <option value="Defence">Defence</option>
                  <option value="Self Employed">Self Employed</option>
                  <option value="Not Working">Not Working</option>
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Employee Company Details
                </label>
                <input
                  type="text"
                  name="employee_company_details"
                  value={formData.employee_company_details}
                  onChange={handleChange}
                  required
                  placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                />
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Salary Range
                </label>
                <div className="flex gap-4">
                  <select
                    name="money_type"
                    value={formData.money_type}
                    onChange={handleChange}
                    required
                    placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                  >
                    <option value="">Select Currency</option>
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="INR">INR - Indian Rupee</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="JPY">JPY - Japanese Yen</option>
                  </select>
                  <select
                    name="salary_duration"
                    value={formData.salary_duration}
                    onChange={handleChange}
                    required
                    placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                  >
                    <option value="" disabled>
                      Select Gothram
                    </option>
                    {getanualdetails.map((gothram, index) => (
                      <option key={index} value={gothram}>
                        {gothram}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                />
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Country
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                >
                  <option value="">Select Country</option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Citizenship
                </label>
                <select
                  name="citizenship"
                  value={formData.citizenship}
                  onChange={handleChange}
                  required
                  placeholder="Enter Higher Education"

                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
            
                >
                  <option value="">Select Citizenship</option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </select>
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
