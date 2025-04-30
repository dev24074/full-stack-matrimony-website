"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MultiSelect } from 'primereact/multiselect';
import 'primereact/resources/primereact.min.css'; 
import 'primeicons/primeicons.css';
import 'primereact/resources/themes/saga-blue/theme.css';
import jwt_decode from 'jsonwebtoken';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Educationdesign() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    PreferenceAge: [],
    PreferenceHeight: [],
    PreferenceMaritalStatus: [],
    PreferencePhysicalStatus: [],
    FoodType: [],
    HomeType: [],
    Citizenship: [],
    EducationType: [],
    Occupation: [],
    Salary: [],
  });

  const [Rigsternumber, setRegisterNumber] = useState("");
  const [usermarragestatus, setmarrragestatus] = useState([]);
  const [getannualicom, setannualincome] = useState([]);
  const [useFamilytype, SetFamilyType] = useState([]);
  const [isClient, setIsClient] = useState(false);
  const [userfoodetype, setfoodtypeapi] = useState([]);
  const [getqualification, setqulaification] = useState([]);
  const [getOcuupation, setOcuupation] = useState([]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem('jwtToken'); // Use localStorage instead of sessionStorage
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
  console.log("Regitsernumber", Rigsternumber);

  useEffect(() => {
    const fetchMaritalStatus = async () => {
      try {
        const response = await fetch("/Admin/Api/Basicdetails/marragestatus");
        const result = await response.json();
        const statuses = result?.map((item) => item.Marragestatus) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setmarrragestatus(formatted);
      } catch (error) {
        console.error("Error fetching marital status:", error);
      }
    };

    fetchMaritalStatus();
  }, []);

  useEffect(() => {
    const fetchfamilyvalue = async () => {
      try {
        const response = await fetch("/Admin/Api/Familydetails/FamilyValue");
        const result = await response.json();
        const statuses = result?.map((item) => item.FamilyValue) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        SetFamilyType(formatted);
      } catch (error) {
        console.error("Error fetching family values:", error);
      }
    };

    fetchfamilyvalue();
  }, []);

  useEffect(() => {
    const fetchannual = async () => {
      try {
        const response = await fetch("/Admin/Api/Professional/AnualIncome");
        const result = await response.json();
        const statuses = result?.map((item) => item.Amount) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setannualincome(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchannual();
  }, []);

  useEffect(() => {
    const fetchfoodetype = async () => {
      try {
        const response = await fetch("/Admin/Api/Basicdetails/foodtype");
        const result = await response.json();
        const statuses = result?.map((item) => item.FoodTypename) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setfoodtypeapi(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchfoodetype();
  }, []);

  useEffect(() => {
    const fetchQualification = async () => {
      try {
        const response = await fetch("/Admin/Api/educationapi");
        const result = await response.json();
        const statuses = result?.map((item) => item.Education) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setqulaification(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchQualification();
  }, []);

  useEffect(() => {
    const fetchQualification = async () => {
      try {
        const response = await fetch("/Admin/Api/Professional/Occupation");
        const result = await response.json();
        const statuses = result?.map((item) => item.OccupationName) || [];
        const formatted = statuses.map((status) => ({
          label: status,
          value: status
        }));

        setOcuupation(formatted);
      } catch (error) {
        console.error("Error fetching annual income:", error);
      }
    };

    fetchQualification();
  }, []);

  const countries = [
    { value: "", label: "Any" },
    { value: "IN", label: "India" },
    { value: "US", label: "United States of America" },
    { value: "AE", label: "United Arab Emirates" },
    { value: "MY", label: "Malaysia" },
    { value: "GB", label: "United Kingdom" },
    { value: "AU", label: "Australia" },
    { value: "SA", label: "Saudi Arabia" },
    { value: "CA", label: "Canada" },
    { value: "SG", label: "Singapore" },
    { value: "KW", label: "Kuwait" },
    { value: "AF", label: "Afghanistan" },
    { value: "AL", label: "Albania" },
    { value: "DZ", label: "Algeria" },
    { value: "AS", label: "American Samoa" },
    { value: "AD", label: "Andorra" },
    { value: "AO", label: "Angola" },
    { value: "AI", label: "Anguilla" }
  ];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "religion") {
      setFormData((prev) => ({ ...prev, cast: "", subcast: "" }));
    }
  };

  const handleMultipleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value.map((item) => item.name || item),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.PreferenceAge || formData.PreferenceAge.length === 0) {
      formData.PreferenceAge = null;
    }
    const formDataToSend = new FormData();
    formDataToSend.append("Rigsternumber", Rigsternumber);
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });

    try {
      const response = await fetch("/api/parnerpefences", {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Form Submitted Successfully!");
        router.push("/Register/partnerprefrencereligions");
      } else {
        toast.error("Error: " + result.error);
      }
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
          
          <div className="flex items-center justify-between pb-6 border-b border-orange-300">
            <h2 className="text-3xl font-extrabold text-orange-700">Partner Preference Information</h2>
          </div>
          <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-8 mt-8">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-4/12 px-4">
                <label className="block  text-blueGray-600 text-xs font-bold mb-2">
                  Preference Age
                </label>
                <MultiSelect
                  value={formData.PreferenceAge}
                  onChange={(e) => handleMultipleChange("PreferenceAge", e.value)}
                  options={[...Array(40)].map((_, i) => {
                    const ageValue = i + 18;

                    return {
                      label: `${ageValue} years`,
                      value: ageValue,
                    };
                  })}
                  optionLabel="label"
                  display="chip"
                  placeholder="Select Age"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>

              <div className="w-full lg:w-4/12 px-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preference Height
                </label>
                <MultiSelect
                  value={formData.PreferenceHeight}
                  onChange={(e) => handleMultipleChange("PreferenceHeight", e.value)}
                  options={[...Array(61)].map((_, i) => {
                    const startInches = 36;
                    const endInches = 96;
                    const inchesValue = startInches + i;

                    if (inchesValue > endInches) return null;
                    const feet = Math.floor(inchesValue / 12);
                    const inches = inchesValue % 12;

                    return {
                      label: `${feet} feet ${inches} inches`,
                      value: `${feet} feet ${inches} inches`,
                    };
                  })}
                  optionLabel="label"
                  display="chip"
                  placeholder="Select Height"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>

              <div className="w-full lg:w-4/12 px-4">
                <label className="block  text-blueGray-600 text-xs font-bold mb-2">
                  Marital Status Preference
                </label>
                <MultiSelect
                  value={formData.PreferenceMaritalStatus}
                  onChange={(e) => handleMultipleChange("PreferenceMaritalStatus", e.value)}
                  options={usermarragestatus}
                  optionLabel="label"
                  display="chip"
                  filter
                  placeholder="Select Marital Status"
                  panelStyle={{ maxHeight: '200px' }}
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap">
              <div className="w-full lg:w-4/12 px-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Physical Status
                </label>
                <MultiSelect
                  value={formData.PreferencePhysicalStatus}
                  onChange={(e) => handleMultipleChange("PreferencePhysicalStatus", e.value)}
                  options={[
                    { label: "None", value: "None" },
                    { label: "Physically challenged", value: "Physically challenged" },
                  ]}
                  optionLabel="label"
                  display="chip"
                  placeholder="Select Physical Status"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>

              <div className="w-full lg:w-4/12 px-4">
                <label className="block  text-blueGray-600 text-xs font-bold mb-2">
                  Food Preference
                </label>
                <MultiSelect
                  value={formData.FoodType || []}
                  onChange={(e) => handleMultipleChange("FoodType", e.value || [])}
                  options={userfoodetype}
                  optionLabel="label"
                  display="chip"
                  placeholder="Select Food Type"
                  maxSelectedLabels={3}
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-800 text-sm transition duration-200 ease-in-out hover:border-orange-400"

                />
              </div>

              <div className="w-full lg:w-4/12 px-4">
                <label className="block  text-blueGray-600 text-xs font-bold mb-2">
                  Home Preference
                </label>
                <MultiSelect
                  value={formData.HomeType || []}
                  onChange={(e) => handleMultipleChange("HomeType", e.value || [])}
                  options={useFamilytype}
                  optionLabel="label"
                  display="chip"
                  filter
                  placeholder="Select Home Type"
                  panelStyle={{ maxHeight: '200px' }}
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap">
              <div className="w-full lg:w-4/12 px-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preference Countries
                </label>
                <MultiSelect
                  value={formData.Citizenship || []}
                  onChange={(e) => handleMultipleChange("Citizenship", e.value || [])}
                  options={countries}
                  filter
                  optionLabel="label"
                  display="chip"
                  placeholder="Select Country"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>

              <div className="w-full lg:w-4/12 px-4">
                <label className="block  text-blueGray-600 text-xs font-bold mb-2">
                  Preference EducationType
                </label>
                <MultiSelect
                  value={formData.EducationType || []}
                  onChange={(e) => handleMultipleChange("EducationType", e.value || [])}
                  options={getqualification}
                  optionLabel="label"
                  display="chip"
                  filter
                  placeholder="Select Qualifications"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>

              <div className="w-full lg:w-4/12 px-4">
                <label className="block  text-blueGray-600 text-xs font-bold mb-2">
                  Preference Occupation
                </label>

                <MultiSelect
                  value={formData.Occupation || []}
                  onChange={(e) => handleMultipleChange("Occupation", e.value || [])}
                  options={getOcuupation}
                  optionLabel="label"
                  filter
                  display="chip"
                  placeholder="Select Profession"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap">
              <div className="w-full lg:w-4/12 px-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preference Monthly Income
                </label>
                <MultiSelect
                  value={formData.Salary || []}
                  onChange={(e) => handleMultipleChange("Salary", e.value || [])}
                  options={getannualicom}
                  optionLabel="label"
                  display="chip"
                  placeholder="Select Salary Range"
                  className="w-full min-w-[200px] appearance-none border border-gray-300 bg-white py-3 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 text-sm"
                />
              </div>
            </div>

            <div className="text-center pt-6">
              <button
                type="submit"
                className="px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg shadow-lg transition duration-300"
              >
                Save and Continue
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
