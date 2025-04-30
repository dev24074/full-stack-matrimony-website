<div className="w-full px-4 mb-6">
  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
    Marital Status
  </label>
  <div className="relative">
    <select
      name="marital_status"
      value={formData.marital_status}
      onChange={handleInputChange}
      required
      className="block w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-12 rounded-2xl leading-tight focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 shadow-sm transition-all duration-200"
    >
      <option value="">Select Marriage Status</option>
      {getmarragestastus.map((status, index) => (
        <option key={index} value={status}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </option>
      ))}
    </select>

    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
      <ChevronDown className="w-5 h-5" />
    </div>
  </div>
</div>

{/* Conditionally render additional fields if marital status is not "single" */}
{formData.marital_status !== "single" && formData.marital_status !== "" && (
  <>
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Children Count
      </label>
      <input
        type="text"
        name="children_count"
        value={formData.children_count || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Children Count"
      />
    </div>

    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Children Type
      </label>
      <input
        type="text"
        name="children_type"
        value={formData.children_type || ""}
        onChange={handleInputChange}
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
        placeholder="Enter Children Type"
      />
    </div>
  </>
)}
