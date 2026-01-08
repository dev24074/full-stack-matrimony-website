// In your ../Matches/[id]/pagedesign.jsx/Sample file
import React from 'react';

export default function PreferencesTable() { // Keep your existing component name
  const preferences = [
    { label: "Preferred Groom's Age", value: "24-28 yrs" },
    { label: "Preferred Height", value: "5'5\" - 6'5\"" },
    { label: "Preferred Marital Status", value: "Never Married" },
    { label: "Preferred Mother Tongue", value: "Tamil" },
    { label: "Preferred Physical Status", value: "Normal" },
    { label: "Preferred Eating Habits", value: "Non-Vegetarian, Eggetarian" },
    { label: "Preferred Smoking Habits", value: "Doesn't Matter" },
    { label: "Preferred Drinking Habits", value: "Doesn't Matter" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-md w-full">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Preference Details</h1>
        <div className="space-y-4">
          {preferences.map((preference, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-600 font-medium">{preference.label}</span>
              <span className="text-gray-800 font-semibold">{preference.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
