'use client';
import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import sideimage from '../../Assert/AdminPortal/Loginpage.jpg';
import Image from 'next/image';

export default function Login() {
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [Admintype, setAdmintype] = useState('superadmin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const loginType = loginIdentifier.includes('@') ? 'email' : 'userLoginId';
      console.log('Attempting to log in with:', { loginIdentifier, password, AdminUserype: Admintype });

      const response = await fetch('/Admin/Api/loginApi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          [loginType]: loginIdentifier,
          password,
          AdminUserype: Admintype,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.error || 'An error occurred. Please try again.');
        return;
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      toast.success('Login successful!');
      setTimeout(() => {
        window.location.href = '/Admin/Dashboard';
      }, 2000);
    } catch (error) {
      toast.error('Failed to connect to the server. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="flex h-screen items-center justify-center bg-gradient-to-br from-orange-500 via-orange-600 to-red-600">
        <div className="flex w-4/5 max-w-6xl bg-white shadow-lg rounded-lg">
          <div className="flex flex-1 flex-col items-center justify-center p-10">
            <div className="relative w-full aspect-square md:aspect-[4/3]">
              <Image
                src={sideimage}
                alt="Door opening"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center p-10">
            <h2 className="mb-6 text-3xl font-bold text-gray-800">Login to Your Admin</h2>
            {error && <div className="text-red-600 mb-4">{error}</div>}

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="loginIdentifier" className="block text-sm font-medium text-gray-700">
                  Email Address  User Login ID
                </label>
                <input
                  type="text"
                  id="loginIdentifier"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 p-3"
                  placeholder="Enter Email or User Login ID"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 p-3"
                  placeholder="******"
                />
              </div>

              <div>
                <label htmlFor="AdminUserype" className="block text-sm font-medium text-gray-700">
                  Admin User Login Type
                </label>
                <select
                  id="AdminUserype"
                  value={Admintype}
                  onChange={(e) => setAdmintype(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 p-3"
                >
                  <option value="SuperAdmin">Super Admin</option>
                  <option value="Admin">Admin</option>
                  <option value="moderator">Moderator</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-md bg-orange-600 py-2 text-white hover:bg-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50 shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out"
                disabled={loading}
              >
                {loading ? 'Logging In...' : 'LOGIN'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
