'use client'
import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";

const AccordionInformation = ({ onFilterChange }) => {
  const { handleSubmit, control } = useForm();
  const [minAge] = useState(21);
  const [maxAge] = useState(60);
  const ageOptions = [...Array(60).keys()].map((age) => ({ value: age + 1, label: age + 1 }));
  const [minHeight] = useState(150);
  const [maxHeight] = useState(200);
  const heightOptions = [...Array(51).keys()].map((height) => ({ value: height + 150, label: `${height + 150} cm` }));

  const optionsProfile = [{ value: "Self", label: "Self" }, { value: "Parent", label: "Parent" }];
  const optionsMarital = [{ value: "Single", label: "Single" }, { value: "Married", label: "Married" }];
  const optionsLanguage = [{ value: "English", label: "English" }, { value: "Spanish", label: "Spanish" }];
  const optionsPhysicalStatus = [{ value: "Normal", label: "Normal" }, { value: "Differently Abled", label: "Differently Abled" }];

  const [matchReligion, setMatchReligion] = useState([
    { value: "Hindu", label: "Hindu" },
    { value: "Muslim", label: "Muslim" },
    { value: "Christian", label: "Christian" },
    { value: "Sikh", label: "Sikh" },
    { value: "Buddhist", label: "Buddhist" },
    { value: "Other", label: "Other" },
  ]);

  const [getmatchreligions, setGetMatchReligions] = useState([]);
  const [userdata, setUserdata] = useState([]);
  const [visibleUsers, setVisibleUsers] = useState([]);
  const [registerNumber, setRegisterNumber] = useState(null);

  const handlereligon = (selected) => {
    setGetMatchReligions(selected);
  };

  const onSubmit = async (data) => {
    onFilterChange(data);

    // Filter the user data based on the selected filters
    const filteredUsers = userdata.filter((user) => {
      // Check if the user matches the selected filters
      return (
        (data.minAge ? user.age >= data.minAge : true) &&
        (data.maxAge ? user.age <= data.maxAge : true) &&
        (data.minHeight ? user.height >= data.minHeight : true) &&
        (data.maxHeight ? user.height <= data.maxHeight : true) &&
        (data.profileCreatedBy ? data.profileCreatedBy.includes(user.profileCreatedBy) : true) &&
        (data.maritalStatus ? data.maritalStatus.includes(user.maritalStatus) : true) &&
        (data.motherTongue ? data.motherTongue.some((lang) => user.motherTongue.includes(lang)) : true) &&
        (data.physicalStatus ? data.physicalStatus.includes(user.physicalStatus) : true) &&
        (data.religion ? data.religion.some((religion) => user.religion.includes(religion)) : true)
      );
    });

    // Log the user IDs of the filtered users
    const userIds = filteredUsers.map(user => user.userId);
    console.log("Filtered User IDs:", userIds);

    // Optionally, update the state with the filtered users
    setVisibleUsers(filteredUsers);
  };

  useEffect(() => {
    if (!registerNumber) return;

    const fetchMatchData = async () => {
      try {
        const response = await fetch(`/api/matchapi?register_number=${registerNumber}`);
        if (!response.ok) throw new Error("API fetch failed");

        const data = await response.json();
        const users = Array.isArray(data) ? data : [data];

        setUserdata(users);
        setVisibleUsers(users);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchMatchData();
  }, [registerNumber]);

  return (
    <div className="flex">
      <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-lg border border-gray-200" style={{ width: "500px" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <details className="p-6 rounded-xl shadow-md border border-gray-300 bg-orange-300 open:bg-orange-400 transition-all">
            <summary className="font-semibold cursor-pointer text-white text-lg">Basic Details</summary>
            <div className="grid grid-cols-1 gap-6 mt-4">
              {/* Age Range Filter */}
              <div>
                <label className="block font-medium text-gray-700">Age Range</label>
                <div className="flex gap-2 items-center">
                  <Controller
                    name="minAge"
                    control={control}
                    defaultValue={minAge}
                    render={({ field }) => (
                      <Select {...field} options={ageOptions.filter((age) => age.value >= 20)} className="w-full" onChange={(selected) => field.onChange(selected)} />
                    )}
                  />
                  <span className="text-gray-500">to</span>
                  <Controller
                    name="maxAge"
                    control={control}
                    defaultValue={maxAge}
                    render={({ field }) => (
                      <Select {...field} options={ageOptions.filter((age) => age.value > minAge)} className="w-full" />
                    )}
                  />
                </div>
              </div>
              {/* Height Range Filter */}
              <div>
                <label className="block font-medium text-gray-700">Height Range (cm)</label>
                <div className="flex gap-2 items-center">
                  <Controller name="minHeight" control={control} defaultValue={minHeight} render={({ field }) => <Select {...field} options={heightOptions} className="w-full" />} />
                  <span className="text-gray-500">to</span>
                  <Controller name="maxHeight" control={control} defaultValue={maxHeight} render={({ field }) => <Select {...field} options={heightOptions.filter((height) => height.value > minHeight)} className="w-full" />} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {/* Profile Created By */}
              <div>
                <label className="block font-medium text-gray-700">Profile Created By</label>
                <Controller
                  name="profileCreatedBy"
                  control={control}
                  render={({ field }) => <Select {...field} options={optionsProfile} className="w-full" />}
                />
              </div>
              {/* Marital Status */}
              <div>
                <label className="block font-medium text-gray-700">Marital Status</label>
                <Controller
                  name="maritalStatus"
                  control={control}
                  render={({ field }) => (
                    <Select {...field} options={optionsMarital} isMulti className="w-full" placeholder="Select Marital Status" />
                  )}
                />
              </div>
              {/* Mother Tongue */}
              <div>
                <label className="block font-medium text-gray-700">Mother Tongue</label>
                <Controller
                  name="motherTongue"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={optionsLanguage}
                      isMulti
                      className="w-full"
                      placeholder="Select Mother Tongue"
                    />
                  )}
                />
              </div>
              {/* Physical Status */}
              <div>
                <label className="block font-medium text-gray-700">Physical Status</label>
                <Controller name="physicalStatus" control={control} render={({ field }) => <Select {...field} options={optionsPhysicalStatus} className="w-full" />} />
              </div>
            </div>
          </details>

          {/* Religious Details */}
          <br />
          <details className="p-6 rounded-xl shadow-md border border-gray-300 bg-orange-300 open:bg-orange-400 transition-all">
            <summary className="font-semibold cursor-pointer text-white text-lg">Religious Details</summary>
            <Select
              options={matchReligion}
              isMulti
              value={getmatchreligions}
              onChange={handlereligon}
              placeholder="Select Religion"
              className="w-full"
            />
          </details>

          <button type="submit" className="w-full bg-blue-500 text-white py-2 mt-4 rounded-lg">
            Apply Filters
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccordionInformation;
