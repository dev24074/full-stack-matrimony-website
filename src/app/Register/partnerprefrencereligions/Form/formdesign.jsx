"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MultiSelect } from "primereact/multiselect";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";
import jwt_decode from 'jsonwebtoken';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Religion() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    preferencereligion: [],
    preferencecast: [],
    preferencesubcast: [],
    preferencemothertongue: [],
    preferencesatrt: [],
    preferencerassi: [],
    preferencedosham: [],
    preferencetime: [],
    doshamname: [],
  });

  const [Rigsternumber, setRegisterNumber] = useState("");
  const [getReligiondetails, setreligiontype] = useState([]);
  const [Getcastdetails, setcastdetails] = useState([]);
  const [getsubdetails, setsubdetails] = useState([]);
  const [getrassidetails, setrassidetsil] = useState([]);
  const [getnaksraidetails, setrnksradetsil] = useState([]);
  const [getdoshamdetails, setdohamdetsil] = useState([]);
  const [getgothram, setgothram] = useState([]);
  const [getmotherlanguage, setmotherlanguage] = useState([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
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
    }
  }, []);
  console.log("Regitsernumber", Rigsternumber);

  useEffect(() => {
    const fetchfoodetype = async () => {
      try {
        const response = await fetch("/Admin/Api/ReligionAdd");
        const result = await response.json();
        const statuses = result?.data?.map((item) => item.ReligionName) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setreligiontype(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchfoodetype();
  }, []);
  console.log(getReligiondetails, "foodetype");

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/ReligionAdd/Castadd");
        const result = await response.json();
        const statuses = result?.data?.map((item) => item.castName) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setcastdetails(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/ReligionAdd/subcatadd");
        const result = await response.json();
        const statuses = result?.data?.map((item) => item.subcastName) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setsubdetails(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/RassiApiDetails");
        const result = await response.json();
        const statuses = result?.map((item) => item.Rassi) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setrassidetsil(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/Nakkstara");
        const result = await response.json();
        const statuses = result?.map((item) => item.name) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setrnksradetsil(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/Doshamadminapi");
        const result = await response.json();
        const statuses = result?.map((item) => item.Doshamname) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setdohamdetsil(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/gothram");
        const result = await response.json();
        const statuses = result?.map((item) => item.Gothram) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setgothram(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);

  useEffect(() => {
    const fetchcastdetails = async () => {
      try {
        const response = await fetch("/Admin/Api/Basicdetails/Language");
        const result = await response.json();
        const statuses = result?.map((item) => item.MotherTongue) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setmotherlanguage(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchcastdetails();
  }, []);
  console.log("Mother language", ".", getmotherlanguage);

  const handleMultipleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("Rigsternumber", Rigsternumber);

    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, Array.isArray(value) ? JSON.stringify(value) : value);
    });

    try {
      const response = await fetch("/api/preferanceforreligion", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      toast.success("Form Submitted Successfully!");
      console.log("Form Submitted Successfully:", result);
      router.push("/");
    } catch (error) {
      toast.error("Failed to submit data: " + error.message);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <section className="bg-gradient-to-br from-orange-200 to-orange-300 min-h-screen p-0">
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-orange-200">
        <div className="">
          
          <div className="flex items-center justify-between pb-6 border-b border-orange-300 m-3">
            <h2 className="text-3xl font-extrabold text-orange-700">Partner Preference Information</h2>
          </div>
            <form onSubmit={handleSubmit}>
         
              <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12 px-4">
                  <label className="block uppercase text-blueGray-600 text-xs font-bold mb-2">
                    Religion Preference
                  </label>

                  <MultiSelect
                    value={formData.preferencereligion}
                    onChange={(e) => handleMultipleChange("preferencereligion", e.value)}
                    options={getReligiondetails}
                    optionLabel="label"
                    display="chip"
                    placeholder="Select Religion"
                    className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                      />
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <label className="block uppercase text-blueGray-600 text-xs font-bold mb-2">
                    Preferred Caste
                  </label>
                  <MultiSelect
                    value={formData.preferencecast}
                    onChange={(e) => handleMultipleChange("preferencecast", e.value)}
                    options={Getcastdetails}
                    filter
                    optionLabel="label"
                    display="chip"
                    placeholder="Select Caste"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <label className="block uppercase text-blueGray-600 text-xs font-bold mb-2">
                    Sub Cast
                  </label>
                  <MultiSelect
                    value={formData.preferencesubcast}
                    onChange={(e) => handleMultipleChange("preferencesubcast", e.value)}
                    options={getsubdetails}
                    filter
                    optionLabel="label"
                    display="chip"
                    placeholder="Select Sub Caste"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>
              </div>

              <br />
              <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12 px-4">
                  <label className="block text-blueGray-600 text-xs font-bold mb-2">
                    Preferred Rassi
                  </label>
                  <MultiSelect
                    value={formData.preferencerassi}
                    onChange={(e) => handleMultipleChange("preferencerassi", e.value)}
                    options={getrassidetails}
                    filter
                    optionLabel="label"
                    display="chip"
                    placeholder="Select Rassi"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <label className="block uppercase text-blueGray-600 text-xs font-bold mb-2">
                    Nakshatra
                  </label>
                  <MultiSelect
                    value={formData.preferencesatrt}
                    onChange={(e) => handleMultipleChange("preferencesatrt", e.value)}
                    options={getnaksraidetails}
                    optionLabel="label"
                    filter
                    display="chip"
                    placeholder="Select Nakshatra"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <label className="block text-blueGray-600 text-xs font-bold mb-2">
                    Dosham
                  </label>
                  <MultiSelect
                    value={formData.preferencedosham}
                    onChange={(e) => handleMultipleChange("preferencedosham", e.value)}
                    options={getdoshamdetails}
                    optionLabel="label"
                    filter
                    display="chip"
                    placeholder="Select Dosham"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>
              </div>

              <br />
              <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12 px-4">
                  <label className="block text-blueGray-600 text-xs font-bold mb-2">
                    Preferred Gothram
                  </label>
                  <MultiSelect
                    value={formData.doshamname}
                    onChange={(e) => handleMultipleChange("doshamname", e.value)}
                    options={getgothram}
                    optionLabel="label"
                    filter
                    display="chip"
                    placeholder="Select Gothram"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <label className="block text-blueGray-600 text-xs font-bold mb-2">
                    Preferred Mother Language
                  </label>
                  <MultiSelect
                    filter
                    value={formData.preferencemothertongue}
                    onChange={(e) => handleMultipleChange("preferencemothertongue", e.value)}
                    options={getmotherlanguage}
                    optionLabel="label"
                    display="chip"
                    placeholder="Select Mother Language"
                                      className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"

                  />
                </div>
              </div>

              <div className="text-center mt-6">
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
      </div>
    </section>
  );
}
