"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import jwt_decode from 'jsonwebtoken';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AboutMeContents() {
  const router = useRouter();
  const [formData, setFormData] = useState({ aboutMe: "" });
  const [selectedImages, setSelectedImages] = useState([]);
  const [Rigsternumber, setRegisterNumber] = useState("");

  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem('jwtToken'); 
        if (!token) return;

        const decodedToken = jwt_decode.decode(token);
        if (decodedToken?.Rigsternumber) {
          setRegisterNumber(decodedToken.Rigsternumber);
        }
      } catch (error) {
        console.error('Error decoding JWT token:', error);
      }
    };

    fetchRegisterNumber();
  }, []);

  useEffect(() => {
    const user = sessionStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files.map((file) => ({ file, preview: URL.createObjectURL(file) })));
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!Rigsternumber) {
      toast.error("Error: Rigsternumber is missing. Please refresh the page.");
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("Rigsternumber", Rigsternumber);
    formDataToSend.append("about_me", formData.aboutMe);
    selectedImages.forEach((image) => formDataToSend.append("file", image.file));

    try {
      const response = await fetch("/api/aboutme", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Form Submitted Successfully!");
        router.push("/Register/Parnerprefarences");
      } else {
        toast.error("Error: " + result.error);
      }
    } catch (error) {
      toast.error("Failed to submit data: " + error.message);
    }
  };

  return (
    <>
      <ToastContainer />
      <section className="bg-gradient-to-br from-orange-200 to-orange-300 min-h-screen p-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white shadow-2xl rounded-3xl p-8 border border-orange-200">
            <div className="flex items-center justify-between pb-6 border-b border-orange-300">
              <h2 className="text-3xl font-extrabold text-orange-700">About User Information</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-8 mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div hidden>
                  <label className="block text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                    Register Number
                  </label>
                  <input
                    type="text"
                    value={Rigsternumber}
                    readOnly
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-gray-200 shadow-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                    About Me
                  </label>
                  <textarea
                    name="aboutMe"
                    value={formData.aboutMe}
                    onChange={handleChange}
                    placeholder="Write about yourself..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-gray-400"
                    rows="3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: "rgb(52, 36, 26)" }}>
                    Upload Profile Pictures
                  </label>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                    id="fileUpload"
                  />
                  <label
                    htmlFor="fileUpload"
                    className="mt-2 bg-orange-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-orange-700"
                  >
                    Select Files
                  </label>
                  {selectedImages.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedImages.map((image, index) => (
                        <div key={index} className="relative">
                          <img
                            src={image.preview}
                            alt="Preview"
                            className="w-16 h-16 object-cover rounded"
                          />
                          <button
                            type="button"
                            className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full p-1"
                            onClick={() => removeImage(index)}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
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
    </>
  );
}
