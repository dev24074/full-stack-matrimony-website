'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import zxcvbn from 'zxcvbn';
import { Loader2 } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginNavbar = dynamic(() => import('../Folder/anthernavbarloginpage'), { ssr: false });

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    mobile: '',
    choosetherelative: '',
    gender: '',
  });
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (error) {
      toast.error(error);
      setError('');
    }
  }, [error]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (success && isLogin) {
      toast.success('Login Successful! Redirecting...');
      setTimeout(() => {
        router.push('/');
      }, 1000);
    }
  }, [success, isLogin]);

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      mobile: '',
      choosetherelative: '',
      gender: '',
    });
    setPasswordStrength(0);
    setError('');
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setFormData({ ...formData, password: pwd });
    const result = zxcvbn(pwd);
    setPasswordStrength(result.score);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let genderValue = '';

    if (value === 'Son' || value === 'Brother') genderValue = 'Male';
    else if (value === 'Daughter') genderValue = 'Female';

    setFormData({ ...formData, [name]: value, gender: genderValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    if (!formData.gender && !isLogin) {
      toast.error('Please select a gender.');
      setLoading(false);
      return;
    }

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/registerapi';
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : new FormData();

      if (!isLogin) {
        body.append('email', formData.email);
        body.append('password', formData.password);
        body.append('mobile', formData.mobile);
        body.append('choosetherelative', formData.choosetherelative);
        body.append('Gender', formData.gender);
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        body: isLogin ? JSON.stringify(body) : body,
        headers: isLogin ? { 'Content-Type': 'application/json' } : undefined,
      });

      let data;
      try {
        data = await res.json();
      } catch (jsonError) {
        throw new Error('Invalid server response. Please try again later.');
      }

      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      toast.success(`${isLogin ? 'Logged in' : 'Registered'} successfully!`);

      if (isLogin) {
        localStorage.setItem('jwtToken', data.token);
        setSuccess(true);
      } else {
        setSuccess(true);
        toast.success('Registration Successful! Redirecting...');
        localStorage.setItem('jwtToken', data.token);
        setTimeout(() => {
          router.push('/Register');
          sessionStorage.setItem('user', data.registerNumber);
        }, 2000);
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const strengthLabel = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColor = [
    'bg-red-500',
    'bg-orange-400',
    'bg-yellow-400',
    'bg-blue-500',
    'bg-green-500',
  ];

  return (
    <>
      <ToastContainer />
      {isClient && <LoginNavbar />}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 p-5">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-row">
          {/* Left Column */}
          <div className="w-1/2 bg-gradient-to-b from-orange-500 to-orange-400 flex justify-center items-center p-10">
            <h1 className="text-4xl text-white font-extrabold leading-tight text-center">
              {isLogin ? 'Welcome Back!' : 'Join Our Community'}
            </h1>
          </div>

          <div className="w-1/2 p-10">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
              {isLogin ? 'Login' : 'Create Account'}
            </h2>

            {error && (
              <p className="mb-4 text-sm text-center text-red-600 bg-red-100 p-2 rounded">
                {error}
              </p>
            )}
            {success && (
              <p className="mb-4 text-sm text-center text-green-600 bg-green-100 p-2 rounded">
                Registration Successful! Redirecting...
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full mt-2 px-4 py-3 border rounded-lg text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <input
                  type="password"
                  name="password"
                  className="w-full mt-2 px-4 py-3 border rounded-lg text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                  required
                  value={formData.password}
                  onChange={handlePasswordChange}
                />
                {!isLogin && formData.password && (
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded h-2 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${strengthColor[passwordStrength]}`}
                        style={{ width: `${(passwordStrength + 1) * 20}%` }}
                      ></div>
                    </div>
                    <p className="text-xs mt-2 text-gray-600">
                      Strength: {strengthLabel[passwordStrength]}
                    </p>
                  </div>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="text-sm font-semibold text-gray-700">Mobile</label>
                  <input
                    type="number"
                    name="mobile"
                    className="w-full mt-2 px-4 py-3 border rounded-lg text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                </div>
              )}

              {!isLogin && (
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Choose the Relation
                  </label>
                  <select
                    name="choosetherelative"
                    value={formData.choosetherelative}
                    onChange={handleChange}
                    required
                    className="w-full mt-2 px-4 py-3 border rounded-lg text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                  >
                    <option value="">Choose the Relation</option>
                    <option value="My Self">My Self</option>
                    <option value="Son">Son</option>
                    <option value="Daughter">Daughter</option>
                    <option value="Brother">Brother</option>
                    <option value="Friend">Friend</option>
                    <option value="broker">Broker</option>
                  </select>
                </div>
              )}
              {!isLogin &&
                (formData.choosetherelative === 'My Self' ||
                  formData.choosetherelative === 'broker') && (
                  <div className="flex mt-4 border border-gray-300 rounded-lg overflow-hidden w-full">
                    <button
                      type="button"
                      className={`w-1/2 py-2 text-center ${
                        formData.gender === 'Male'
                          ? 'text-orange-500 font-semibold bg-gray-100'
                          : 'text-gray-600'
                      }`}
                      onClick={() => setFormData({ ...formData, gender: 'Male' })}
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      className={`w-1/2 py-2 text-center ${
                        formData.gender === 'Female'
                          ? 'text-orange-500 font-semibold bg-gray-100'
                          : 'text-gray-600'
                      }`}
                      onClick={() => setFormData({ ...formData, gender: 'Female' })}
                    >
                      Female
                    </button>
                  </div>
                )}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-md disabled:opacity-50"
              >
                {loading && <Loader2 className="animate-spin w-5 h-5" />}
                {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
              </button>
            </form>
            <div className="mt-8 text-center">
              <button
                onClick={toggleForm}
                className="text-orange-600 hover:underline text-sm font-semibold"
              >
                {isLogin ? 'Create an account' : 'Already have an account? Login'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
