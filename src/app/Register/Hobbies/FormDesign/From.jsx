"use client";

import { useEffect, useState } from "react";
import jwt_decode from "jsonwebtoken";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function InterestsForm() {
  const router = useRouter();

  const [selectedInterests, setSelectedInterests] = useState({
    fitness: [],
    creation: [],
    fun: [],
    Other: [],
  });

  const [registernumber, setRegisterNumber] = useState("");
  const [interestsData, setInterestsData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClient, setIsClient] = useState(false); // Added to ensure client-side rendering

  useEffect(() => {
    setIsClient(true); // Mark as client-side rendering
  }, []);

  useEffect(() => {
    if (!isClient) return; // Prevent server-side execution

    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        if (!token) return;

        const decodedToken = jwt_decode.decode(token);
        if (decodedToken?.Registernumber) {
          setRegisterNumber(decodedToken.Registernumber);
        }
      } catch (error) {
        console.error("Error decoding JWT token:", error);
      }
    };

    fetchRegisterNumber();
  }, [isClient]);

  useEffect(() => {
    if (!isClient) return; // Prevent server-side execution

    const fetchHobbies = async () => {
      try {
        const response = await fetch("/Admin/Api/hobbiesmanagemern");
        if (!response.ok) throw new Error("Failed to fetch hobbies");

        const result = await response.json();
        const groupedHobbies = result.reduce((acc, hobby) => {
          const category = hobby.cartgory || "Other";
          if (!acc[category]) acc[category] = [];
          acc[category].push(hobby.nameofhobbies);
          return acc;
        }, {});

        setInterestsData(groupedHobbies);
      } catch (error) {
        console.error("Error fetching hobbies:", error);
      }
    };

    fetchHobbies();
  }, [isClient]);

  const handleCheckboxChange = (category, interest) => {
    setSelectedInterests((prev) => {
      const updatedCategory = (prev[category] || []).includes(interest)
        ? prev[category].filter((item) => item !== interest)
        : [...(prev[category] || []), interest];

      return { ...prev, [category]: updatedCategory };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!registernumber) {
      toast.error("Register number is required");
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("Registernumber", registernumber);
    formData.append("fitness", JSON.stringify(selectedInterests.fitness || [])); // Ensure fitness is sent
    formData.append("creation", JSON.stringify(selectedInterests.creation));
    formData.append("fun", JSON.stringify(selectedInterests.fun));
    formData.append("Other", JSON.stringify(selectedInterests.Other || [])); // Ensure Other is sent

    console.log("Submitting data:", {
      Registernumber: registernumber,
      fitness: selectedInterests.fitness || [],
      creation: selectedInterests.creation,
      fun: selectedInterests.fun,
      Other: selectedInterests.Other || [],
    });

    try {
      const response = await fetch("/api/hubbies", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("Response data:", data);

      if (response.ok) {
        router.push("/Register/Usercontactiformation");
        toast.success("Data submitted successfully!");

      } else {
        toast.error("Error: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Failed to send data", error);
      toast.error("Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <section className="bg-gradient-to-br from-orange-200 to-orange-300 min-h-screen p-0">
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto">
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-orange-200">
          <div className="flex flex-col gap-2 pb-6 border-b border-orange-300 m-3">
            <h2 className="text-3xl font-extrabold text-orange-700">Select Your Interests</h2>
            <p className="text-gray-600 text-sm">
              Choose hobbies that match your personality. You can select multiple from each category.
            </p>
          </div>

          {Object.keys(interestsData).length === 0 ? (
            <div className="text-center py-10">
              <span className="text-orange-500 font-semibold animate-pulse">Loading interests...</span>
            </div>
          ) : (
            Object.entries(interestsData).map(([category, interests]) => (
              <div key={category} className="mb-6">
                <h3 className="text-xl font-semibold text-orange-600 capitalize border-l-4 border-orange-400 pl-3 mb-2">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3 mt-2">
                  {interests.map((interest) => {
                    const isSelected = (selectedInterests[category] || []).includes(interest);

                    return (
                      <label
                        key={interest}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-all
                          ${
                            isSelected
                              ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md scale-105"
                              : "bg-gray-100 text-gray-700 hover:bg-orange-100"
                          }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleCheckboxChange(category, interest)}
                          className="hidden"
                        />
                        <span>{interest}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))
          )}

          <div className="flex justify-center mt-6">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg shadow-lg transition duration-300"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
