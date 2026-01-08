import React from 'react';
import AddUserModal from '../components/AddUserModal';
import MaritalStatusModal from '../components/MaritalStatusModal';

const HomePage = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Welcome to Matrimonial Portal</h1>

      <div className="flex justify-center space-x-6 mb-8">
        <AddUserModal />
        <MaritalStatusModal />
      </div>

      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold">Your Profile</h2>
        <p><strong>Register Number:</strong> KT100040</p>
        <p><strong>Gender:</strong> Male</p>
      </div>
    </div>
  );
};

export default HomePage;
