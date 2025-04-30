"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LoginNavbar from "@/app/Folder/anthernavbarloginpage";
import { toast, ToastContainer } from "react-toastify"; // Import ToastContainer
import "react-toastify/dist/ReactToastify.css";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    mobile: "",
    choosetherelative: "",
    gender: "",
  });
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    let genderValue = "";

    if (value === "Son" || value === "Brother") genderValue = "Male";
    else if (value === "Daughter") genderValue = "Female";

    setFormData({ ...formData, [name]: value, gender: genderValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!formData.gender) {
      toast.error("Please select a gender.");
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append("email", formData.email);
    formDataObj.append("password", formData.password);
    formDataObj.append("mobile", formData.mobile);
    formDataObj.append("choosetherelative", formData.choosetherelative);
    formDataObj.append("Gender", formData.gender);

    try {
      const res = await fetch("/api/auth/registerapi", {
        method: "POST",
        body: formDataObj,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error); 
        toast.error(data.error);
        return;
      }

      setSuccess(true);
      toast.success("Registration Successful! Redirecting...");
      localStorage.setItem("jwtToken", data.token); 
      setTimeout(() => {
        router.push("/Register");
        sessionStorage.setItem("user", data.registerNumber); 
      }, 2000);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <LoginNavbar />
      <ToastContainer /> 
      <section className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg">
          <h2 className="text-2xl font-bold text-center text-gray-800">Sign Up</h2>
          {error && <p className="text-red-500 text-center mt-2">{error}</p>}
          {success && <p className="text-green-500 text-center mt-2">Registration Successful! Redirecting...</p>}
          
          <form onSubmit={handleSubmit} className="mt-4">
            <input
              type="text"
              name="email"
              placeholder="User Register Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-300"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 mt-4 border rounded-lg focus:ring focus:ring-blue-300"
              required
            />

            <input
              type="number"
              name="mobile"
              placeholder="Enter Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full p-3 mt-4 border rounded-lg focus:ring focus:ring-blue-300"
              required
            />

            <div className="flex flex-col items-center p-4">
              
              <select
                name="choosetherelative"
                value={formData.choosetherelative}
                onChange={handleChange}
                required
                className="border px-3 py-2 rounded w-full"
              >
                <option value="">Choose the Relation</option>
                <option value="My Self">My Self</option>
                <option value="Son">Son</option>
                <option value="Daughter">Daughter</option>
                <option value="Brother">Brother</option>
                <option value="Friend">Friend</option>
                <option value="broker">Broker</option>
              </select>

              {(formData.choosetherelative === "Son" ||
                formData.choosetherelative === "Daughter" ||
                formData.choosetherelative === "Brother") && (
                <p className="mt-4 text-lg font-semibold">
                </p>
              )}

{formData.choosetherelative === "My Self"||formData.choosetherelative ==="broker" && (
        <div className="flex mt-4 border border-gray-300 rounded-lg overflow-hidden w-full">
          <button
   
            type="button"
            className={`w-1/2 py-2 text-center ${
              formData.gender === "Male" ? "text-orange-500 font-semibold bg-gray-100" : "text-gray-600"
            }`}
            onClick={() => setFormData({ ...formData, gender: "Male" })}
          >
            Male
          </button>
          <button
            type="button"
            className={`w-1/2 py-2 text-center ${
              formData.gender === "Female" ? "text-orange-500 font-semibold bg-gray-100" : "text-gray-600"
            }`}
            onClick={() => setFormData({ ...formData, gender: "Female" })}
          >
            Female
          </button>
        </div>
      )}
            </div>

            <button
              type="submit"
              className="w-full mt-4 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Register
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
