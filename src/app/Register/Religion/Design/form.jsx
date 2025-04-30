"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import jwt_decode from "jsonwebtoken";
import LoginNavbar from "@/app/Folder/anthernavbarloginpage";
import ProgressBar from "@/app/components/ProgressBar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Religion() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [formData, setFormData] = useState({
    religion: "",
    cast: "",
    subcast: "",
    gothram: "",
    star: "",
    rassi: "",
    dosham: "",
    doahamname: "",
  });
  const [Rigsternumber, setRegisterNumber] = useState("");
  const [setdoshmadmindetails, getthosham] = useState([]);
  const [GetGothramdetails, SetGothramDetails] = useState([]);
  const [data, setData] = useState([]);
  const [religions, setReligions] = useState([]);
  const [getreligions, getsetReligions] = useState([]);
  const [Getnrassi, GetSetrassi] = useState([]);
  const [filteredCasts, setFilteredCasts] = useState([]);
  const [filteredSubcasts, setFilteredSubcasts] = useState([]);

  useEffect(() => {
    setIsClient(true);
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

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await fetch("/Admin/Api/Doshamadminapi");
        const result = await response.json();
        const languages = result?.map((item) => item.Doshamname) || [];
        getthosham(languages);
      } catch (error) {
        console.error("Error fetching dosham:", error);
      }
    };

    fetchLanguages();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/Admin/Api/ReligionAdd/subcatadd");
        const result = await response.json();
        const fullData = result?.data || [];
        setData(fullData);

        const uniqueReligions = Array.from(
          new Map(fullData.map((item) => [item.religion_id, item.ReligionName]))
        ).map(([id, name]) => ({ id, name }));

        setReligions(uniqueReligions);
      } catch (error) {
        console.error("Error fetching religion/cast data:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await fetch("/Admin/Api/Nakkstara");
        const result = await response.json();
        const languages = result?.map((item) => item.name) || [];
        getsetReligions(languages);
      } catch (error) {
        console.error("Error fetching dosham:", error);
      }
    };

    fetchLanguages();
  }, []);

  useEffect(() => {
    const fetchgothram = async () => {
      try {
        const response = await fetch("/Admin/Api/gothram");
        const result = await response.json();
        const languages = result?.map((item) => item.Gothram) || [];
        SetGothramDetails(languages);
      } catch (error) {
        console.error("Error fetching dosham:", error);
      }
    };

    fetchgothram();
  }, []);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await fetch("/Admin/Api/RassiApiDetails");
        const result = await response.json();
        const languages = result?.map((item) => item.Rassi) || [];
        GetSetrassi(languages);
      } catch (error) {
        console.error("Error fetching dosham:", error);
      }
    };

    fetchLanguages();
  }, []);

  if (!isClient) return null;

  const handleReligionChange = (e) => {
    const selectedName = e.target.value;
    setFormData((prev) => ({ ...prev, religion: selectedName, cast: "", subcast: "" }));
    setFilteredSubcasts([]);

    const casts = data.filter((item) => item.ReligionName === selectedName);
    const uniqueCasts = Array.from(
      new Map(casts.map((item) => [item.cast_id, item.castName]))
    ).map(([id, name]) => ({ id, name }));

    setFilteredCasts(uniqueCasts);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "cast") {
      const subcasts = data.filter((item) => item.castName === value);
      const uniqueSubcasts = Array.from(
        new Map(subcasts.map((item) => [item.subcast_id, item.subcastName]))
      ).map(([id, name]) => ({ id, name }));
      setFilteredSubcasts(uniqueSubcasts);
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
      const response = await fetch("/api/Religion", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Form Submitted Successfully!");
        router.push("/Register/Familydetails");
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
            <h2 className="text-3xl font-extrabold text-orange-700">User Religion Information</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8 mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Religion
                </label>
                <select
                  name="religion"
                  value={formData.religion}
                  onChange={handleReligionChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="" disabled>Select Religion</option>
                  {religions.map((religion) => {
                    const capitalizedName = religion.name.charAt(0).toUpperCase() + religion.name.slice(1);
                    return (
                      <option key={religion.id} value={religion.name}>
                        {capitalizedName}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Cast
                </label>
                <select
                  name="cast"
                  value={formData.cast}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                  disabled={!formData.religion}
                >
                  <option value="" disabled>Select Cast</option>
                  {filteredCasts.map((cast) => {
                    const capitalizedCastName = cast.name
                      .split(" ")
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(" ");
                    return (
                      <option key={cast.id} value={cast.name}>
                        {capitalizedCastName}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Sub Cast
                </label>
                <select
                  name="subcast"
                  value={formData.subcast}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                  disabled={!formData.cast}
                >
                  <option value="" disabled>Select Subcast</option>
                  {filteredSubcasts.map((subcast) => (
                    <option key={subcast.id} value={subcast.name}>
                      {subcast.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Gothram
                </label>
                <select
                  name="gothram"
                  value={formData.gothram}
                  onChange={handleChange}
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="" disabled>Select Gothram</option>
                  {GetGothramdetails.map((gothram) => {
                    const capitalizedGothram = gothram
                      .split(" ")
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(" ");
                    return (
                      <option key={gothram} value={gothram}>
                        {capitalizedGothram}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Rassi
                </label>
                <select
                  name="rassi"
                  value={formData.rassi}
                  onChange={handleChange}
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="" disabled>Select Rassi</option>
                  {Getnrassi.map((rassi) => (
                    <option key={rassi} value={rassi}>
                      {rassi}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Star (Nakshatra)
                </label>
                <select
                  name="star"
                  value={formData.star}
                  onChange={handleChange}
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="" disabled>Select Star</option>
                  {getreligions.map((star) => (
                    <option key={star} value={star}>
                      {star}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-orange-700 text-sm font-bold mb-2">
                  Dosham
                </label>
                <select
                  name="dosham"
                  value={formData.dosham}
                  onChange={handleChange}
                  className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                >
                  <option value="">Select Dosham</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              {formData.dosham === "yes" && (
                <div>
                  <label className="block text-orange-700 text-sm font-bold mb-2">
                    Dosham Details
                  </label>
                  <select
                    name="doahamname"
                    value={formData.doahamname}
                    onChange={handleChange}
                    className="w-full px-3 py-3 bg-white rounded text-sm shadow focus:outline-none"
                  >
                    <option value="" disabled>Select Dosham</option>
                    {setdoshmadmindetails.map((dosham) => (
                      <option key={dosham} value={dosham}>
                        {dosham}
                      </option>
                    ))}
                  </select>
                </div>
              )}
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
