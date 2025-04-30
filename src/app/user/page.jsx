"use client";
import { useEffect, useState } from "react";

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const idToUse = localStorage.getItem("id") || "21"; 
        if (!idToUse) {
          setError("No user ID available.");
          setLoading(false);
          return;
        }

        const response = await fetch(`/api/AlldetailsUser?id=${idToUse}`);
        if (!response.ok) {
          throw new Error(`Error: ${response.statusText}`);
        }

        const contentType = response.headers.get("Content-Type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();

          if (data.error) {
            throw new Error(data.error);
          }

          setUser(data.data);
        } else {
          throw new Error("Expected JSON response, but got something else.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="flex justify-center p-6 bg-gray-50">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-lg p-6 transition-all hover:shadow-2xl">
        <div className="flex flex-col items-center">
          <img
            src={user.image_url || "/default-avatar.png"}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-blue-600 shadow-lg"
          />
          <h2 className="mt-4 text-2xl font-semibold text-gray-800">{user.contact_person_name || "Unknown User"}</h2>
          <p className="text-gray-500 mt-2">{user.about_me || "No bio available"}</p>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700">Personal Info</h3>
          <ul className="mt-2 space-y-2 text-gray-600">
            <li>
              <strong>Register Number:</strong> {user.Rigsternumber || "N/A"}
            </li>
            <li>
              <strong>Email:</strong> {user.email || "N/A"}
            </li>
            <li>
              <strong>Mobile:</strong> {user.mobile || "N/A"}
            </li>
            <li>
              <strong>Age:</strong> {user.ubd_age || "N/A"}
            </li>
            <li>
              <strong>Height:</strong> {user.ubd_height || "N/A"}
            </li>
            <li>
              <strong>Mother Language:</strong> {user.mother_language || "N/A"}
            </li>
          </ul>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700">Employment Info</h3>
          <ul className="mt-2 space-y-2 text-gray-600">
            <li>
              <strong>Education:</strong> {user.Higher_education || "N/A"}
            </li>
            <li>
              <strong>Company:</strong> {user.employee_company_details || "N/A"}
            </li>
            <li>
              <strong>Salary:</strong> {user.Salary || "N/A"}
            </li>
          </ul>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700">Family Info</h3>
          <ul className="mt-2 space-y-2 text-gray-600">
            <li>
              <strong>Father's Name:</strong> {user.fathername || "N/A"}
            </li>
            <li>
              <strong>Mother's Name:</strong> {user.mothername || "N/A"}
            </li>
            <li>
              <strong>Family Type:</strong> {user.familytype || "N/A"}
            </li>
          </ul>
        </div>

        <div className="mt-6 text-center">
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-md shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
           
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
