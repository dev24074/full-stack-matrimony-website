'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import zxcvbn from 'zxcvbn';
import { Loader2 } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import { motion } from 'framer-motion';
import imgs from '../../Assert/Marrage.png';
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
  const [imageSrc, setImageSrc] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    const storedImage = localStorage.getItem('welcomeImage');
    setImageSrc(storedImage || 'https://example.com/welcome-image.png');
  }, []);

  useEffect(() => {
    if (success && isLogin) {
    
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

      console.log('Submitting to:', endpoint); // Debugging log
      console.log('Form Data:', isLogin ? body : Object.fromEntries(body.entries())); 

      const res = await fetch(endpoint, {
        method: 'POST',
        body: isLogin ? JSON.stringify(body) : body,
        headers: isLogin ? { 'Content-Type': 'application/json' } : undefined,
      });

      let data;
      try {
        data = await res.json();
      } catch (jsonError) {
        console.error('JSON Parsing Error:', jsonError); // Debugging log
        throw new Error('Invalid server response. Please try again later.');
      }

      if (!res.ok) {
        console.error('Server Error:', data); // Debugging log
        throw new Error(data.error || 'Something went wrong');
      }

      toast.success(`${isLogin ? 'Logged in' : 'Registered'} successfully!`);

      if (isLogin) {
        localStorage.setItem('jwtToken', data.token);
        setSuccess(true);
      } else {
        setSuccess(true);
        localStorage.setItem('jwtToken', data.token);
        setTimeout(() => {
          router.push('/Register');
          sessionStorage.setItem('user', data.registerNumber);
        }, 2000);
      }
    } catch (err) {
      console.error('Submission Error:', err); // Debugging log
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
      {isClient &&
      
      <div style={{ position: "sticky", top: 0 ,zIndex: 1000}}>
      <LoginNavbar />
      </div>
      
      }
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-white opacity-10 rounded-full -top-10 -left-10"></div>
        <div className="absolute w-96 h-96 bg-white opacity-10 rounded-full -bottom-20 -right-20"></div>
        <div className="absolute w-64 h-64 bg-white opacity-10 rounded-full top-20 left-1/2 transform -translate-x-1/2"></div>
        <div className="absolute w-48 h-48 bg-white opacity-10 rounded-full top-1/4 left-10"></div>
        <div className="absolute w-56 h-56 bg-white opacity-10 rounded-full bottom-1/4 right-10"></div>

        <motion.div 
          key={isLogin ? "login" : "register"}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row"
        >
          <div className="md:w-1/2 bg-gradient-to-b from-orange-500 to-orange-400 flex flex-col justify-center items-center p-8">
            <img 
              src={imgs} 
              alt="Welcome Image" 
              className="w-32 h-32 mb-4 rounded-full shadow-lg"
            />
            <h1 className="text-4xl md:text-5xl text-white font-extrabold leading-tight text-center drop-shadow-lg">
              {isLogin ? 'Welcome Back!' : 'Join Our Community'}
            </h1>
          </div>
          <div className="md:w-1/2 p-10">
            <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-8">
              {isLogin ? 'Login' : 'Create Account'}
            </h2>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 text-sm text-center text-red-600 bg-red-100 p-2 rounded"
              >
                {error}
              </motion.p>
            )}
            {success && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 text-sm text-center text-green-600 bg-green-100 p-2 rounded"
              >
                Registration Successful! Redirecting...
              </motion.p>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full mt-2 px-4 py-3 border rounded-xl text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="w-full mt-2 px-4 py-3 border rounded-xl text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                    required
                    value={formData.password}
                    onChange={handlePasswordChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  >
                    {showPassword ? "🙈 Hide" : "👁️ Show"}
                  </button>
                  {!isLogin && formData.password && (
                    <span
                      className="absolute right-12 top-4/5 transform -translate-y-1/2 text-xl"
                      title={
                        ['Very Weak 😟', 'Weak 😕', 'Fair 😐', 'Good 😊', 'Strong 😃'][passwordStrength]
                      }
                    >
                      {['😟', '😕', '😐', '😊', '😃'][passwordStrength]}
                    </span>
                  )}
                </div>
              </div>

              {!isLogin && (
                <>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Mobile</label>
                    <input
                      type="number"
                      name="mobile"
                      className="w-full mt-2 px-4 py-3 border rounded-xl text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
  <label style={{
    fontSize: '0.875rem', 
    fontWeight: '600',    
    color: '#4B5563'       
  }}>
    Choose the Relation
  </label>
  <select
    name="choosetherelative"
    value={formData.choosetherelative}
    onChange={handleChange}
    required
    style={{
      width: '100%',
      marginTop: '0.5rem',
      padding: '0.75rem 1rem',
      border: '1px solid #D1D5DB',
      borderRadius: '0.75rem',     
      color: '#4B5563',          
      outline: 'none',
      boxShadow: '0 0 0 3px rgba(251, 146, 60, 0)', 
    }}
    onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(251, 146, 60, 0.4)'}
    onBlur={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(251, 146, 60, 0)'}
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

                  {(formData.choosetherelative === 'My Self' || formData.choosetherelative === 'broker'  || formData.choosetherelative === 'Friend') && (
                    <div className="flex mt-4 border border-gray-300 rounded-xl overflow-hidden w-full">
                      <button
                        type="button"
                        className={`w-1/2 py-2 text-center transition-all duration-300 ${
                          formData.gender === 'Male'
                            ? 'text-orange-500 font-semibold bg-gray-100 hover:bg-orange-200'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                        onClick={() => setFormData({ ...formData, gender: 'Male' })}
                      >
                        Male
                      </button>
                      <button
                        type="button"
                        className={`w-1/2 py-2 text-center transition-all duration-300 ${
                          formData.gender === 'Female'
                            ? 'text-orange-500 font-semibold bg-gray-100 hover:bg-orange-200'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                        onClick={() => setFormData({ ...formData, gender: 'Female' })}
                      >
                        Female
                      </button>
                    </div>
                  )}
                </>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 hover:scale-105 transition-all duration-200 text-white font-bold rounded-xl shadow-md disabled:opacity-50"
              >
                {loading && <Loader2 className="animate-spin w-5 h-5" />}
                {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
              </button>
            </form>
            <div className="mt-8 text-center">
              <button
                onClick={toggleForm}
                className="text-orange-600 hover:underline text-sm font-semibold transition-all"
              >
                {isLogin ? 'Create an account' : 'Already have an account? Login'}
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </>
  );
}
