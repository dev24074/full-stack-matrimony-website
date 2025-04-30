'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Select from "react-select";


export default function ProfileSearch() {
  const [activeTab, setActiveTab] = useState('profileId');
  const [matrimonyId, setMatrimonyId] = useState('');
  const [isValidProfile, setIsValidProfile] = useState(false);
  const [debouncedId, setDebouncedId] = useState('');
  const router = useRouter();
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(35);
  const [minHeight, setMinHeight] = useState("5'5\"");
  const [maxHeight, setMaxHeight] = useState("6'0\"");
  const [foodType, setFoodType] = useState([]);
  const [optionFoodType, setOptionFoodType] = useState([]); 
  const [optionmarrage, Setoptionmarrage] = useState([]); 
  const [GetMarragestatus, SetMarrageconset] = useState([]); 
  const heightOptions = [
    "4'0\"", "4'1\"", "4'2\"", "4'3\"", "4'4\"", "4'5\"", "4'6\"", "4'7\"", "4'8\"", "4'9\"", "4'10\"", "4'11\"",
    "5'0\"", "5'1\"", "5'2\"", "5'3\"", "5'4\"", "5'5\"", "5'6\"", "5'7\"", "5'8\"", "5'9\"", "5'10\"", "5'11\"",
    "6'0\"", "6'1\"", "6'2\"", "6'3\"", "6'4\"", "6'5\"", "6'6\"", "6'7\"", "6'8\"", "6'9\"", "6'10\"", "6'11\"",
    "7'0\""
  ];
  const options = [
    { value: "self,friend,others,parents,relative,sibling", label: "Any" },
    { value: "self", label: "Self" },
    { value: "friend", label: "Friend" },
    { value: "others", label: "Others" },
    { value: "parents", label: "Parents" },
    { value: "relative", label: "Relative" },
    { value: "sibling", label: "Sibling" }
  ];
  const optionsMaritalStatus = [
    { value: "single", label: "Single" },
    { value: "married", label: "Married" },
    { value: "divorced", label: "Divorced" },
    { value: "widowed", label: "Widowed" },

  ];
  const optionsMotherTongue = [
    { value: "English", label: "English" },
    { value: "Hindi", label: "Hindi" },
    { value: "Tamil", label: "Tamil" },
  ];
  const optionsPhysicalStatus = [
    { value: "no", label: "Normal" },
    { value: "yes", label: "Disabled" },
  ];


  const religionOptions = [
    { value: "any", label: "Any" },
    { value: "hindu", label: "hindu" },
    { value: "christian", label: "Christian" },
    { value: "muslim", label: "Muslim" },
    { value: "sikh", label: "Sikh" },
  ];


  const casteOptions = [
    
    { value: "Vanniyar", label: "Vanniyar" },
    { value: "sozhiya_vellalar", label: "Sozhiya Vellalar" },
    { value: "other", label: "Other" },
    { value: "kongu_vellalar", label: "Kongu Vellalar" },
    { value: "mudaliar", label: "Mudaliar" },
  ];

  
  const subCasteOptions = [
    { value: "any", label: "Any" },
    { value: "specific", label: "Specific" },
    { value: "example1", label: "Example Subcaste 1" },
    { value: "example2", label: "Example Subcaste 2" },
  ];
  const rassiOptions = [
    "Any",
    "Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)", 
    "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrischika (Scorpio)", 
    "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"
  ];

  const doshamnamedetails=[
    "Any",
    "Mangal Dosha (Kuja Dosha)",
    "Pitru Dosha"," Kaal Sarpa Dosha","Nadi Dosha","Shani Dosha","Guru Chandal Dosha","Grahan Dosha","Gandmool Dosha","Balarishta Dosha",
  ]
    

  const nakshatraOptions = [
    "Any",
    "Ashwini", "Bharani", "Krithika", "Rohini", "Mrigashirsha", "Aardhra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
  "Hastha", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshta", "Moola",
  "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revathi"
  ];


  const careerOptions = [
    { value: "Any", label: "Any" },
    { value: "Administration", label: "Administration" },
    { value: "Agriculture", label: "Agriculture" },
    { value: "Airline", label: "Airline" },
    { value: "Architecture_design", label: "Architecture & Design" },
    { value: "Banking_finance", label: "Banking & Finance" },
    { value: "Beauty_fashion", label: "Beauty & Fashion" },
    { value: "Bpo_customer_service", label: "BPO & Customer Service" },
    { value: "Civil_services", label: "Civil Services" },
    { value: "Corporate_professionals", label: "Corporate Professionals" },
    { value: "Defence", label: "Defence" },
    { value: "Doctor", label: "Doctor" },
    { value: "Education_training", label: "Education & Training" },
    { value: "Engineering", label: "Engineering" },
    { value: "Hospitality", label: "Hospitality" },
    { value: "It_software", label: "IT & Software" },
    { value: "Legal", label: "Legal" },
    { value: "Media_entertainment", label: "Media & Entertainment" },
    { value: "Medical_healthcare_other", label: "Medical & Healthcare - Other" },
    { value: "Merchant_navy", label: "Merchant Navy" },
    { value: "Others", label: "Others" },
    { value: "Police / Law Enforcement", label: "Police / Law Enforcement" },
    { value: "Scientist", label: "Scientist" },
    { value: "Senior_management", label: "Senior Management" },
    { value: "Not_working", label: "Not Working" },
  ];

  const annualIncomeOptions = [
    { value: "below_50_thousand", label: "Less than Rs.50 Thousand" },
  { value: "50_thousand", label: "Rs.50 Thousand" },
  { value: "1 lakh", label: "Rs.1 Lakh" },
  { value: "2 lakhs", label: "Rs.2 Lakhs" },
  { value: "3 lakhs", label: "Rs.3 Lakhs" },
  { value: "4 lakhs", label: "Rs.4 Lakhs" },
  { value: "5 lakhs", label: "Rs.5 Lakhs" },
  { value: "6 lakhs", label: "Rs.6 Lakhs" },
  { value: "7 lakhs", label: "Rs.7 Lakhs" },
  { value: "8 lakhs", label: "Rs.8 Lakhs" },
  { value: "9 lakhs", label: "Rs.9 Lakhs" },
  { value: "10 lakhs", label: "Rs.10 Lakhs" },
  { value: "12 lakhs", label: "Rs.12 Lakhs" },
  { value: "14 lakhs", label: "Rs.14 Lakhs" },
  { value: "16 lakhs", label: "Rs.16 Lakhs" },
  { value: "18 lakhs", label: "Rs.18 Lakhs" },
  { value: "20 lakhs", label: "Rs.20 Lakhs" },
  { value: "25 lakhs", label: "Rs.25 Lakhs" },
  { value: "30 lakhs", label: "Rs.30 Lakhs" },
  { value: "35 lakhs", label: "Rs.35 Lakhs" },
  { value: "40 lakhs", label: "Rs.40 Lakhs" },
  { value: "45 lakhs", label: "Rs.45 Lakhs" },
  { value: "50 lakhs", label: "Rs.50 Lakhs" },
  { value: "60 lakhs", label: "Rs.60 Lakhs" },
  { value: "70 lakhs", label: "Rs.70 Lakhs" },
  { value: "80 lakhs", label: "Rs.80 Lakhs" },
  { value: "90 lakhs", label: "Rs.90 Lakhs" },
  { value: "1 crore", label: "Rs.1 Crore" },
  { value: "above_1_crore", label: "Rs.1 Crore & Above" }  ];

  const Eating_habits  = [
     { value: "Any", label: "Any" },
    { value: "Non-Vegetarian", label: "Non-Vegetarian" },
    { value: "veg", label: "Vegetarian" },
    { value: "Not Specified", label: "Not Specified" },
    { value: "Eggetarian", label: "Eggetarian" },
   
  ];
  const Smoking_habits = [
    { value: "Any", label: "Doesn't Matter" },
    { value: "Never Smokes", label: "Never Smokes" },
    { value: "Smokes Occasionally", label: "Smokes Occasionally" },
    { value: "Smokes Regularly", label: "Smokes Regularly" },
    { value: "Not Specified", label: "Not Specified" },
  ];
  const [userSmoking_habits, setSmoking_habits] = useState([]);
  
  const Drinking_habits = [
    { value: "Any", label: "Doesn't Matter" },
    { value: "Never Drinks", label: "Never Drinks" },
    { value: "Drinks Regularly", label: "Drinks Regularly" },
    { value: "Drinks Socially", label: "Drinks Socially" },
    { value: "Not Specified", label: "Not Specified" },
  ];
  const [userDrinking_habits, setDrinking_habits] = useState([]);
  
  const employmentOptions = [
    { value: "government", label: "Government" },
    { value: "private", label: "Private" },
    { value: "business", label: "Business" },
    { value: "self_employed", label: "Self Employed" },
    { value: "freelancer", label: "Freelancer" },
    { value: "retired", label: "Retired" },
    { value: "not_working", label: "Not Working" },
  ];
  



  const Financial_status = [
    { value: "Any", label: "Any" },
    { value: "Rich / Affluent", label: "Rich / Affluent" },
    { value: "Middle class", label: "Middle class" },
    { value: "High class", label: "High class" },
    { value: "Upper middle class", label: "Upper middle class" },
    { value: "Not Specified", label: "Not Specified" },
  ];
  const [userFinancial_status, setFinancial_status] = useState([]);
  
  const Religious_values = [
    { value: "Any", label: "Any" },
    { value: "Liberal", label: "Liberal" },
    { value: "Moderate", label: "Moderate" },
    { value: "Orthodox", label: "Orthodox" },
    { value: "Traditional", label: "Traditional" },
    { value: "Not Specified", label: "Not Specified" },
  ];
  const[userdataReligious_values,setReligious_values]=useState([])
  const Family_type = [
    { value: "Any", label: "Any" },
    { value: "Joint", label: "Joint" },
    { value: "Nuclear", label: "Nuclear" },
    { value: "Others", label: "Others" },
    { value: "Not Specified", label: "Not Specified" },
  ];
  const[userdataFamily_type,setFamily_type]=useState([])
  const countries = ["Any",
    "in", "United States", "United Kingdom", "Canada", "Australia",
    "Germany", "France", "Japan", "China", "Brazil", "South Africa", "Mexico"
  ];

  const Citizenshipdetials = [
    "Any",
    "India", "United States", "United Kingdom", "Canada", "Australia",
    "Germany", "France", "Japan", "China", "Brazil", "South Africa", "Mexico"
  ];

  
  const FormatedCitizenshipdetials = Citizenshipdetials.map(option => ({
    value: option,
    label: option,
  }));
  const formattedcountries = countries.map(option => ({
    value: option,
    label: option,
  }));
  
  const [selectedemploymentOptions, setSelectedemploymentOptions] = useState([]);
  const [Citizenship, SetCitizenship] = useState([]);
  const [selectedannualIncomeOptions, setSelectedannualIncomeOptions] = useState([]);
  
  const formattedNakshatraOptions = nakshatraOptions.map(option => ({
    value: option,
    label: option,
  }));


  const formatteddoshamnamedetails = rassiOptions.map(option => ({
    value: option,
    label: option,
  }));
  const formattedrassiOptions = doshamnamedetails.map(option => ({
    value: option,
    label: option,
  }));

  const [selectedNakshatra, setSelectedNakshatra] = useState([]);
  const [selectedDosham, setSelectedDosham] = useState([]);
  const [selectedrassi, setSelecteddrassi] = useState([]);

  const [selectedSubCastes, setSelectedSubCastes] = useState([]);
  const [RegisterNumber, setRegisterNumber] = useState([]);
  const [selectedCastes, setSelectedCastes] = useState([]);
  const [selectedReligions, setSelectedReligions] = useState([]);
  const [physicalStatus, setPhysicalStatus] = useState([]);
  const [userdata, setUserdata] = useState(null);
  const [Counterpreferenced, SetCounterpreferenced] = useState(null);
  const [getCoiuntrytype, SetCoiuntrytype] = useState(null);
  const [GetcareerOptions, SetcareerOptions] = useState(null);
  const [GetOccupation, SetOccupation] = useState(null);
  const [GetOptioninlanguage, Setoptionlanguage] = useState(null);
  const [Getmothertongetails,Setmothertogne] = useState(null);
console.log("Getmothertongetails",Getmothertongetails);

  const [selectedOptions, setSelectedOptions] = useState([options[0]]);

  const heightToInches = (height) => {
    const [feet, inches] = height.split("'").map(num => parseInt(num.replace('"', ''), 10));
    return (feet * 12) + inches;
  };

  const ageOptions = Array.from({ length: 50 -18}, (_, i) => i + 18);
  const handleClick = async () => {
    if (matrimonyId && isValidProfile) {
      router.push(`/Search/${matrimonyId}`);
    }
  };

  const[GetGender,SetGender]=useState('');

  useEffect(() => {
    if (GetGender === "Male") {
      SetGender("Female"); 
    }
  }, [GetGender]);
  console.log("Get Gender",GetGender);
  
  const Genderdetails=GetGender;

  


  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const storedId = sessionStorage.getItem("user");
        console.log("storedid",storedId);
        
        if (!storedId) {
          console.error("No user ID found in sessionStorage");
          return;
        }

        const response = await fetch(`/api/auth/registerapi/?id=${storedId}`);
        const data = await response.json(); 
        console.log("Register Number",data);
           
        if (response.ok && data?.Rigsternumber) {
          setRegisterNumber(data.Rigsternumber);
          SetGender(data?.Gender)
        } else {
          console.error("Error fetching Rigsternumber:", data.error || "Invalid response data");
        }
      } catch (error) {
        console.error("Error fetching register number:", error);
      }
    };

    fetchRegisterNumber();
  }, []);
  
 
  

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedId(matrimonyId);
    }, 500);

    return () => clearTimeout(handler);
  }, [matrimonyId]);

  useEffect(() => {
    if (!debouncedId) return;

    const fetchData = async () => {
      try {
        const response = await fetch(`/api/Searchapiregisternumber?Rigsternumber=${debouncedId}`);
        const data = await response.json();
        setIsValidProfile(data?.exists || false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsValidProfile(false);
      }
    };
    fetchData();
  }, [debouncedId]);

  
  useEffect(() => {

    const fetchMatchData = async () => {
      try {
        const response = await fetch(`/api/AlldetailsUser/SearchallUser`);
        const data = await response.json();
          console.log("Search api", data);
              
        if (Array.isArray(data)) {
          setUserdata(data);
        } else {
          setUserdata([data]);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchMatchData();
  }, []);

  const [matchReligion, setMatchReligion] = useState([]);
  const [getmatchreligions, Setmatchreligions] = useState([]);
  const [matchcast, setmatchcast] = useState([]);
  const [GetMatchoption, SetMatchoptioncast] = useState([]);
  const [GetStaroption,SetstarOption] = useState([]);
  const [setaiskoption,SetOptionStars] = useState([]);
  const [GetoptionHomeType,SetoptionHomeType] = useState([]);

useEffect(() => {
  if (!RegisterNumber) {
      console.error("RegisterNumber is missing or invalid!");
      return;
  }

  const fetchUserPreferences = async () => {
      try {
          const response = await fetch(`/api/Searchapiforuserdata?register_number=${RegisterNumber}`, {
              method: "GET",
              headers: {
                  "Content-Type": "application/json",
              },
          });
          const data = await response.json();
          console.log("User details:", data.preferencesatrt);

          setOptionFoodType(Eating_habits);
          SetCounterpreferenced(formattedcountries);
          SetcareerOptions(careerOptions);
          Setoptionmarrage(optionsMaritalStatus);
          Setoptionlanguage(optionsMotherTongue);
          Setmatchreligions(religionOptions);
          setmatchcast(casteOptions);
          SetstarOption(formattedNakshatraOptions);
          SetoptionHomeType(Financial_status);

          const SelectforMarragestatus = optionsMaritalStatus.find((opt) => opt.value === data.PreferenceMaritalStatus);
          SetMarrageconset(SelectforMarragestatus ? [SelectforMarragestatus] : []);

          const selectedReligionStatus = religionOptions.find(
            (opt) => opt.value === data.preferencereligion
          );
          setMatchReligion(selectedReligionStatus ? [selectedReligionStatus] : []);
          
// Cast
const CastSearch = casteOptions.find(
  (opt) => opt.value === data.preferencecast
);
SetMatchoptioncast(CastSearch ? [CastSearch] : []);
// NAkkstara
const OptionStar = casteOptions.find(
  (opt) => opt.value === data.preferencesatrt
);
if (!OptionStar) {
  console.warn(`No match found for preferencesatrt: ${data.preferencesatrt}`);
}
SetOptionStars(OptionStar ? [OptionStar] : []);





          const selectedFoodType = Eating_habits.find((opt) => opt.value === data.FoodType);
          setFoodType(selectedFoodType ? [selectedFoodType] : []);

          const SelectLanguage = optionsMotherTongue.find((opt) => opt.value === data.preferencemothertongue);
          Setmothertogne(SelectLanguage ? [SelectLanguage] : []);

          const selectedCountry = formattedcountries.find((opt) => opt.value === data.Citizenship);
          SetCoiuntrytype(selectedCountry ? [selectedCountry] : []);

          const Occupation = careerOptions.find((opt) => opt.value === data.Occupation);
          SetOccupation(Occupation ? [Occupation] : []);

      } catch (error) {
          console.error("Error fetching user preferences:", error.message);
      }
  };

  fetchUserPreferences();
}, [RegisterNumber]);


  useEffect(() => {
    console.log("Updated FoodType:", foodType);
  }, [foodType]);
  
// Handle Religon
const handlereligon = (selectedOptions) => {
  Setmatchreligions(selectedOptions);
};

// Handdle caset
const handlecast = (selectedOptions) => {
  SetMatchoptioncast(selectedOptions);
};

// FoodType
  const handleFoodTypeChange = (selectedOptions) => {
    setFoodType(selectedOptions);
  };

// Cityzenchip
  const handleCitizenshipChange = (selectedOptions) => {
    SetCoiuntrytype(selectedOptions);
  };

  // Occuupation
  const handleOccupaton = (selectedOptions) => {
    SetOccupation(selectedOptions);
  };
  // Mother language
  const handleMotherlanguage = (selectedOptions) => {
    Setmothertogne(selectedOptions);
  };

    // Star Details
    const handleoptionstar = (selectedOptions) => {
      SetOptionStars(selectedOptions);
    };
    //Marriage Status
  const handdleMarragestatus = (selectedOptions) => {
    SetMarrageconset(selectedOptions);
  };

console.log("The Local",GetMarragestatus);
const [loading, setLoading] = useState(false);



  const searchParams = useSearchParams();

  if (!searchParams) {
    console.error("searchParams is undefined");
  }
  const filters = {
    minAge: minAge || "", 
    maxAge: maxAge || "",
    marital_status: GetMarragestatus?.map(option => option.value).join(",") || "",  
    cast: GetMatchoption?.map(option => option.value).join(",") || "",    
    subcast: selectedSubCastes?.map(option => option.value).join(",") || "",   
    religion: getmatchreligions?.map(option => option.value).join(",") || "",   
    star: setaiskoption?.map(option => option.value).join(",") || "", 
    rassi: selectedrassi?.map(option => option.value).join(",") || "", 
    city: searchParams?.get("city") || "",
    dosham: selectedDosham?.map(option => option.value).join(",") || "", 
    employee_type: GetOccupation?.map(option => option.value).join(",") || "",
    salary_duration: selectedannualIncomeOptions?.map(option => option.value).join(",") || "",
    country: getCoiuntrytype?.map(option => option.value).join(",") || "",
    citizenship: getCoiuntrytype?.map(option => option.value).join(",") || "",
    familystatus: userFinancial_status?.map(option => option.value).join(",") || "",
    familyvalue: userdataReligious_values?.map(option => option.value).join(",") || "",
    gothram: userdataFamily_type?.map(option => option.value).join(",") || "",
    gender: searchParams?.get("gender") || Genderdetails || '',
    employee_company_details: searchParams?.get("employee_company_details") || "",
    additionaldegree: searchParams?.get("additionaldegree") || "",
    workname: searchParams?.get("workname") || "",
  };

  // Fetch Data Function

  
  const fetchFilteredData = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams(
        Object.entries(filters).filter(([_, value]) => value !== "")
      ).toString();

      const response = await fetch(`/api/Filterapi?${queryParams}`);

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
    
    } catch (error) {
      console.error("Error fetching user data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredData();
  }, [JSON.stringify(filters)]);

  const handleSubmit = async () => {
    setLoading(true);
    router.push(`/example/Sample?${new URLSearchParams(filters).toString()}`,);
  };



  return (
    <div className="mx-auto mt-10 bg-white border border-white rounded-xl p-6 shadow-lg">
      <div className="flex justify-center items-center gap-4 p-3 shadow-inner bg-gray-100 rounded-full">
        <button
          className={`w-40 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${
            activeTab === 'criteria'
              ? 'bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
          }`}
          onClick={() => setActiveTab('criteria')}
        >
          By Criteria
        </button>

        <button
          className={`w-48 py-2 font-semibold transition-all rounded-full shadow-md duration-300 ${
            activeTab === 'profileId'
              ? 'bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg scale-105'
              : 'text-gray-700 bg-white hover:bg-gray-100 hover:scale-105'
          }`}
          onClick={() => setActiveTab('profileId')}
        >
          By Profile ID
        </button>

        <button
          className="w-48 py-2 font-semibold transition-all rounded-full shadow-md duration-300 text-gray-700 bg-white hover:bg-gray-100 hover:scale-105"
        >
          Saved Search <span className="ml-1 text-xs bg-gray-400 text-white px-2 py-1 rounded-full">0</span>
        </button>
      </div>

      {activeTab === 'profileId' && (


        <div className="bg-white p-6 ">
        <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-5 rounded-lg shadow-lg border border-gray-200">
  <label className="text-sm font-semibold text-gray-700 w-full md:w-auto text-center md:text-left">
    Enter Matrimony ID
  </label>
  <input
    type="text"
    className="w-full md:w-48 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
    placeholder="Eg: KT100007"
    value={matrimonyId}
    onChange={(e) => setMatrimonyId(e.target.value)}
  />
  <button
    className={`w-full md:w-40 p-3 rounded-md font-medium text-white transition-all ${
      matrimonyId && isValidProfile
        ? 'bg-blue-600 hover:bg-blue-700'
        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
    }`}
    disabled={!matrimonyId || !isValidProfile}
    onClick={handleClick}
  >
    View Profile
  </button>

  {!isValidProfile && debouncedId && (
    <p className="text-red-500 text-sm text-center md:text-left mt-2 md:mt-0">
       Invalid Matrimony ID
    </p>
  )}
</div>

        </div>
      )}

      {activeTab === 'criteria' && (


        <div className="mt-6">
        <p className="text-lg md:text-xl font-semibold text-gray-800 text-center mt-4 mb-4">
          Search Profiles Using the Below Criteria
        </p>
        <div className="min-h-screen bg-gradient-to-b  py-10 px-4">
          
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Basic Details</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block font-medium text-gray-700">Age</label>
              <div className="flex gap-2 items-center">
              <select
        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        value={minAge}
        onChange={(e) => {setMinAge(Number(e.target.value));
        }}
      >
        {ageOptions.map((age) => (
          <option key={age} value={age}>
            {age}
          </option>
        ))}
      </select>
                <span className="text-gray-500">to</span>
                <select
        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        value={maxAge}
        onChange={(e) => setMaxAge(Number(e.target.value))}
      >
        {ageOptions
          .filter((age) => age > minAge)
          .map((age) => (
            <option key={age} value={age}>
              {age}
            </option>
          ))}
      </select>
              </div>
            </div>

            <div>
              <label className="block font-medium text-gray-700">Height</label>
              <div className="flex gap-2 items-center">
              <select
        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        value={minHeight}
        onChange={(e) => setMinHeight(e.target.value)}
      >
        {heightOptions.map((height) => (
          <option key={height} value={height}>
            {height}
          </option>
        ))}
      </select>
      <span className="text-gray-500">to</span>
      <select
        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        value={maxHeight}
        onChange={(e) => setMaxHeight(e.target.value)}
      >
        {heightOptions
          .filter((height) => heightToInches(height) > heightToInches(minHeight)) 
          .map((height) => (
            <option key={height} value={height}>
              {height}
            </option>
          ))}
      </select>
              </div>
            </div>

            <div>
              <label className="block font-medium text-gray-700">Profile Created By</label>
              <Select
      options={options}
      isMulti
      value={selectedOptions}
      onChange={setSelectedOptions}
      placeholder="Select Profile Created By"
      className="w-full"
      styles={{
        control: (base) => ({
          ...base,
          borderColor: "gray",
          boxShadow: "none",
          "&:hover": { borderColor: "green" }
        })
      }}
    />
            </div> </div>
            <br/>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div>
        <label className="block font-medium text-gray-700">Marital Status</label>
        <Select
          options={optionmarrage}
          isMulti
          value={GetMarragestatus}
          onChange={handdleMarragestatus}
          placeholder="Select Marital Status"
          className="w-full"
          styles={{
            control: (base) => ({
              ...base,
              borderColor: "gray",
              boxShadow: "none",
              "&:hover": { borderColor: "green" },
            }),
          }}
        />

        
      </div>

      <div>
        <label className="block font-medium text-gray-700">Mother Tongue</label>
        <Select
  options={GetOptioninlanguage}
  isMulti
  value={Getmothertongetails}
  onChange={handleMotherlanguage}
  placeholder="Select Mother Tongue"
  className="w-full"
  styles={{
    control: (base, state) => ({
      ...base,
      borderColor: state.isFocused ? "green" : "gray",
      boxShadow: state.isFocused ? "0 0 5px rgba(175, 99, 44, 0.5)" : "none",
      "&:hover": { borderColor: "green" },
      padding: "6px",
      borderRadius: "8px",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#f9fafb",
      borderRadius: "8px",
      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
      color: state.isSelected ? "white" : "black",
      padding: "10px",
      borderRadius: "6px",
      "&:hover": {
        backgroundColor: "#E8F0FE",
        color: "black",
      },
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#E8F0FE",
      borderRadius: "4px",
      padding: "4px 6px",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "black",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "red",
      "&:hover": {
        backgroundColor: "red",
        color: "white",
      },
    }),
  }}
/>
      </div>

      <div>
        <label className="block font-medium text-gray-700">Physical Status</label>
        <Select
          options={optionsPhysicalStatus}
          isMulti
          value={physicalStatus}
          onChange={setPhysicalStatus}
          placeholder="Select Physical Status"
          className="w-full"
          styles={{
            control: (base) => ({
              ...base,
              borderColor: "gray",
              boxShadow: "none",
              "&:hover": { borderColor: "green" },
            }),
          }}
        />
      </div>
    </div>
 </div>

<div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Religious Details</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
        <label className="block font-medium text-gray-700">Religion</label>
        <Select
          options={matchReligion}
          isMulti
          value={getmatchreligions}
          onChange={handlereligon}
          placeholder="Select Religion"
          className="w-full"
          styles={{
            control: (base, state) => ({
              ...base,
              borderColor: state.isFocused ? "green" : "gray",
              boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
              "&:hover": { borderColor: "green" },
              padding: "6px",
              borderRadius: "8px",
            }),
            menu: (base) => ({
              ...base,
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            }),
            option: (base, state) => ({
              ...base,
              backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
              color: state.isSelected ? "white" : "black",
              padding: "10px",
              borderRadius: "6px",
              "&:hover": {
                backgroundColor: "#E8F0FE",
                color: "black",
              },
            }),
            multiValue: (base) => ({
              ...base,
              backgroundColor: "#E8F0FE",
              borderRadius: "4px",
              padding: "4px 6px",
            }),
            multiValueLabel: (base) => ({
              ...base,
              color: "black",
            }),
            multiValueRemove: (base) => ({
              ...base,
              color: "red",
              "&:hover": {
                backgroundColor: "red",
                color: "white",
              },
            }),
          }}
        />
      </div>

      <div>
      <label className="block font-medium text-gray-700">Caste</label>
      <Select
        options={matchcast}
        isMulti
        value={GetMatchoption}
        onChange={handlecast}
        placeholder="Select Caste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>

    <div>
      <label className="block font-medium text-gray-700">Subcaste</label>
      <Select
        options={subCasteOptions}
        isMulti
        value={selectedSubCastes}
        onChange={setSelectedSubCastes}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
          </div>
        </div>


        <br/>

        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Horoscope Details</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
        <label className="block font-medium text-gray-700">Star</label>
        <Select
      options={GetStaroption}
      isMulti
      value={setaiskoption}
      onChange={handleoptionstar} 
      placeholder="Select Nakshatra"
      className="w-full"
      styles={{
        control: (base, state) => ({
          ...base,
          borderColor: state.isFocused ? "green" : "gray",
          boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
          "&:hover": { borderColor: "green" },
          padding: "6px",
          borderRadius: "8px",
        }),
        menu: (base) => ({
          ...base,
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        }),
        option: (base, state) => ({
          ...base,
          backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
          color: state.isSelected ? "white" : "black",
          padding: "10px",
          borderRadius: "6px",
          "&:hover": {
            backgroundColor: "#E8F0FE",
            color: "black",
          },
        }),
        multiValue: (base) => ({
          ...base,
          backgroundColor: "#E8F0FE",
          borderRadius: "4px",
          padding: "4px 6px",
        }),
        multiValueLabel: (base) => ({
          ...base,
          color: "black",
        }),
        multiValueRemove: (base) => ({
          ...base,
          color: "red",
          "&:hover": {
            backgroundColor: "red",
            color: "white",
          },
        }),
      }}
    />
      </div>

      <div>
      <label className="block font-medium text-gray-700">Profiles Nakstara</label>
      <Select
        options={formatteddoshamnamedetails}
        isMulti
        value={selectedrassi}
        onChange={setSelecteddrassi}
        placeholder="Select Caste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({...base,            backgroundColor: "#E8F0FE",            borderRadius: "4px",            padding: "4px 6px",         }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>

    <div>
      <label className="block font-medium text-gray-700">Dosha(m)
      </label>
      <Select
        options={formattedrassiOptions}
        isMulti
        value={selectedDosham}
        onChange={setSelectedDosham}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
          </div>
        </div>

<br/>


<div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Professional Details</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
        <label className="block font-medium text-gray-700">Occupation</label>
        <Select
  options={GetcareerOptions} 
  isMulti
  value={GetOccupation}
  onChange={handleOccupaton} 
  placeholder="Select Occupation"
  className="w-full"
  styles={{
    control: (base, state) => ({
      ...base,
      borderColor: state.isFocused ? "green" : "gray",
      boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
      "&:hover": { borderColor: "green" },
      padding: "6px",
      borderRadius: "8px",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#f9fafb",
      borderRadius: "8px",
      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "green"
        : state.isFocused
        ? "#b2f5ea" 
        : "#fff",
      color: state.isSelected ? "white" : "black",
      padding: "10px",
      borderRadius: "6px",
      "&:hover": {
        backgroundColor: "#a7e0ff", 
        color: "black",
      },
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#E8F0FE",
      borderRadius: "4px",
      padding: "4px 6px",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "black",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "red",
      "&:hover": {
        backgroundColor: "#ff4d4d", 
        color: "white",
      },
    }),
  }}
/>

      </div>

      <div>
      <label className="block font-medium text-gray-700">Annual Income</label>
      <Select
        options={annualIncomeOptions}
        isMulti
        value={selectedannualIncomeOptions}
        onChange={setSelectedannualIncomeOptions}
        placeholder="Select Caste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>

    <div>
      <label className="block font-medium text-gray-700">Employment Type
      </label>
      <Select
        options={employmentOptions}
        isMulti
        value={selectedemploymentOptions}
        onChange={setSelectedemploymentOptions}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
          </div>
        </div>
<br/>



<div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Location Details</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
  <label className="block font-medium text-gray-700">Nearby Profiles</label>
  <div className="mt-2 space-y-2">
  <label className="flex items-center p-3 bg-gray-100 rounded-lg shadow-sm hover:bg-gray-200 cursor-pointer transition">
    <input type="checkbox" className="form-checkbox text-blue-600 w-5 h-5 accent-blue-500" />
    <span className="ml-3 text-gray-700 font-medium">Near By Your Location</span>
  </label>
</div>

</div>
<div>
 <label className="block font-medium text-gray-700">Country</label>
      <Select
        options={Counterpreferenced}
        isMulti
        value={getCoiuntrytype}
        onChange={handleCitizenshipChange}
        placeholder="Select Caste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>

    <div>
      <label className="block font-medium text-gray-700">Citizenship
      </label>
      <Select
        options={FormatedCitizenshipdetials}
        isMulti
        value={Citizenship}
        onChange={SetCitizenship}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
          </div>
        </div>
    

    <br/>

    
<div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Lifestyle</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
  <label className="block font-medium text-gray-700">Mutual Hobbies</label>
  <div className="mt-2 space-y-2">
  <label className="flex items-center p-3 bg-gray-100 rounded-lg shadow-sm hover:bg-gray-200 cursor-pointer transition">
    <input type="checkbox" className="form-checkbox text-blue-600 w-5 h-5 accent-blue-500" />
    <span className="ml-3 text-gray-700 font-medium">Matches who have similar hobbies as you</span>
  </label>
</div>

</div>
<div>
 <label className="block font-medium text-gray-700">Eating Habits</label>
 <Select
      options={optionFoodType}
      isMulti
      value={foodType}
      onChange={handleFoodTypeChange}
      placeholder="Select Eating Habits"
      className="w-full"
      styles={{
        control: (base, state) => ({
          ...base,
          borderColor: state.isFocused ? "green" : "gray",
          boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
          "&:hover": { borderColor: "green" },
          padding: "6px",
          borderRadius: "8px",
        }),
        menu: (base) => ({
          ...base,
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        }),
        option: (base, state) => ({
          ...base,
          backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
          color: state.isSelected ? "white" : "black",
          padding: "10px",
          borderRadius: "6px",
          "&:hover": {
            backgroundColor: "#E8F0FE",
            color: "black",
          },
        }),
        multiValue: (base) => ({
          ...base,
          backgroundColor: "#E8F0FE",
          borderRadius: "4px",
          padding: "4px 6px",
        }),
        multiValueLabel: (base) => ({
          ...base,
          color: "black",
        }),
        multiValueRemove: (base) => ({
          ...base,
          color: "red",
          "&:hover": {
            backgroundColor: "red",
            color: "white",
          },
        }),
      }}
    />
    </div>

    <div>
      <label className="block font-medium text-gray-700">Smoking Habits

      </label>
      <Select
        options={Smoking_habits}
        isMulti
        value={userSmoking_habits}
        onChange={setSmoking_habits}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>


    <div>
      <label className="block font-medium text-gray-700">Drinking Habits


      </label>
      <Select
        options={Drinking_habits}
        isMulti
        value={userDrinking_habits}
        onChange={setDrinking_habits}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
          </div>
        </div>

        <br/>

        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h5 className="text-xl font-semibold text-gray-800 mb-4">Family Details</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div>
 <label className="block font-medium text-gray-700">Family Status</label>
      <Select
        options={GetoptionHomeType}
        isMulti
        value={userFinancial_status}
        onChange={setFinancial_status}
        placeholder="Select Caste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>

    <div>
      <label className="block font-medium text-gray-700">Family Value
      </label>
      <Select
        options={Religious_values}
        isMulti
        value={userdataReligious_values}
        onChange={setReligious_values}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
    <div>
      <label className="block font-medium text-gray-700">Family Type
      </label>
      <Select
        options={Family_type}
        isMulti
        value={userdataFamily_type}
        onChange={setFamily_type}
        placeholder="Select Subcaste"
        className="w-full"
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "green" : "gray",
            boxShadow: state.isFocused ? "0 0 5px rgba(0, 128, 0, 0.5)" : "none",
            "&:hover": { borderColor: "green" },
            padding: "6px",
            borderRadius: "8px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected ? "green" : state.isFocused ? "#d1fae5" : "#fff",
            color: state.isSelected ? "white" : "black",
            padding: "10px",
            borderRadius: "6px",
            "&:hover": {
              backgroundColor: "#E8F0FE",
              color: "black",
            },
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#E8F0FE",
            borderRadius: "4px",
            padding: "4px 6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "black",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "red",
            "&:hover": {
              backgroundColor: "red",
              color: "white",
            },
          }),
        }}
      />
    </div>
          </div>
        </div>

        <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Loading..." : "Submit"}
      </button>      </div>
    </div>
    

      </div>
      
      )}
    </div>
  );
}
