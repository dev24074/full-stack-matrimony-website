{isModalOpen && (
  <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    <div className="bg-white border-t-8 border-orange-500 rounded-2xl shadow-2xl w-full max-w-xl p-6 sm:p-8 space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-orange-200">
        <h2 className="text-2xl font-semibold text-orange-600">
          {isEditMode ? "Edit Broker Details" : "Add Broker Details"}
        </h2>
        <button
          onClick={toggleModal}
          className="text-orange-400 hover:text-red-500 text-2xl leading-none"
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {!isEditMode && (
            <div className="col-span-1">
              <label className="block text-sm font-medium text-orange-700 mb-1">
                Broker ID
              </label>
              <input
                type="text"
                name="broker_id"
                value={formData.broker_id}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
                placeholder="Enter Broker ID"
              />
            </div>
          )}
          <div className="col-span-1">
            <label className="block text-sm font-medium text-orange-700 mb-1">
              Broker Name
            </label>
            <input
              type="text"
              name="broker_name"
              value={formData.broker_name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter Broker Name"
            />
          </div>
          <div className="col-span-1">
            <label className="block text-sm font-medium text-orange-700 mb-1">
              Broker Mobile Number
            </label>
            <input
              type="text"
              name="MobileNumber"
              value={formData.MobileNumber}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter Mobile Number"
            />
          </div>
          <div className="col-span-1">
            <label className="block text-sm font-medium text-orange-700 mb-1">
              Broker Email
            </label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter Email"
            />
          </div>
          <div className="col-span-1">
            <label className="text-sm font-medium text-orange-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-md border border-orange-300 text-black shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none"
              placeholder="Enter Password"
            />
          </div>
        </div>
        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={toggleModal}
            className="bg-orange-100 text-orange-700 px-5 py-2 rounded-md hover:bg-orange-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}
