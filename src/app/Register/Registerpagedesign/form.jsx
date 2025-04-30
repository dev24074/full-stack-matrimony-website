'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt_decode from 'jsonwebtoken';
import LoginNavbar from '@/app/Folder/anthernavbarloginpage';
import ProgressBar from '@/app/components/ProgressBar';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlinePlus } from 'react-icons/ai';

export default function AccountSettings() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [Rigsternumber, setRegisterNumber] = useState('');
  const [languageOptions, setLanguageOptions] = useState([]);
  const [Marragestatusoption, setMarriageStatusOptions] = useState([]);
  const [formData, setFormData] = useState({
    date_of_birth: '',
    marital_status: '',
    height: '',
    age: '',
    children_count: '',
    children_type: '',
    mother_language: '',
    physical_status: '',
    body_type: '',
    complexion: '',
    physical_reason: '',
    feet: '',
    inches: '',
    decision: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (!token) return;
    try {
      const decodedToken = jwt_decode.decode(token);
      if (decodedToken?.Rigsternumber) {
        setRegisterNumber(decodedToken.Rigsternumber);
      }
    } catch (error) {
      console.error('Error decoding JWT:', error);
    }
  }, []);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const res = await fetch('/Admin/Api/Basicdetails/Language');
        const data = await res.json();
        setLanguageOptions(data.map(item => item.MotherTongue));
      } catch (err) {
        console.error('Language fetch error:', err);
      }
    };
    fetchLanguages();
  }, []);

  useEffect(() => {
    const fetchMarriageStatus = async () => {
      try {
        const res = await fetch('/Admin/Api/Basicdetails/marragestatus');
        const data = await res.json();
        setMarriageStatusOptions(data.map(item => item.Marragestatus));
      } catch (err) {
        console.error('Marriage status fetch error:', err);
      }
    };
    fetchMarriageStatus();
  }, []);

  const calculateAge = (dob) => {
    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'date_of_birth') {
      const age = calculateAge(value);
      setFormData(prev => ({ ...prev, [name]: value, age: age.toString() }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFeetChange = (e) => {
    const feet = e.target.value;
    setFormData(prev => ({
      ...prev,
      feet,
      height: `${feet} feet ${prev.inches || 0} inches`
    }));
  };

  const handleInchesChange = (e) => {
    const inches = e.target.value;
    setFormData(prev => ({
      ...prev,
      inches,
      height: `${prev.feet || 0} feet ${inches} inches`
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let formattedDate = formData.date_of_birth;
    if (formattedDate.includes('-')) {
      const [year, month, day] = formattedDate.split('-');
      formattedDate = `${day}-${month}-${year}`;
    }

    const dataToSend = new FormData();
    dataToSend.append('register_number', Rigsternumber);
    Object.entries({ ...formData, date_of_birth: formattedDate }).forEach(([key, val]) =>
      dataToSend.append(key, val)
    );

    try {
      const res = await fetch('/api/userregister', {
        method: 'POST',
        body: dataToSend
      });

      const result = await res.json();
      if (res.ok) {
        toast.success('Information saved successfully!');
        router.push('/Register/Religion');
      } else {
        toast.error(result.error || 'Submission failed.');
      }
    } catch (err) {
      toast.error('Failed to submit data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-br from-orange-200 to-orange-300 min-h-screen">
      <LoginNavbar />
      <ProgressBar currentStep={1.5} totalSteps={10} />
      <ToastContainer />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-orange-200">
          <div className="flex items-center justify-between pb-6 border-b border-orange-300">
            <h2 className="text-3xl font-extrabold text-orange-700">User Information</h2>
            <button className="text-orange-700 hover:text-orange-900 transition duration-200">
              <AiOutlinePlus size={28} />
            </button>
          </div>
          <p className="mt-6 text-gray-700 text-lg">
            Please fill in your personal details to proceed further with the registration process.
          </p>
          <form onSubmit={handleSubmit} className="space-y-8 mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <label className="text-sm font-semibold text-gray-800">Date of Birth</label>
                <input
                  type="date"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-orange-400 rounded-lg focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-800">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  readOnly
                  className="w-full mt-2 p-3 border bg-gray-100 border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-800">Marital Status</label>
                <select
                  name="marital_status"
                  value={formData.marital_status}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Select Status</option>
                  {Marragestatusoption.map((status, idx) => (
                    <option key={idx} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              {formData.marital_status !== 'single' && formData.marital_status && (
                <>
                  <div>
                    <label className="text-sm font-semibold text-gray-800">Children Count</label>
                    <input
                      type="number"
                      name="children_count"
                      value={formData.children_count}
                      onChange={handleChange}
                      required
                      className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-800">Children Status</label>
                    <select
                      name="children_type"
                      value={formData.children_type}
                      onChange={handleChange}
                      required
                      className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select Status</option>
                      <option value="Living with me">Living with me</option>
                      <option value="Living with others">Living with others</option>
                    </select>
                  </div>
                </>
              )}
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-gray-800">Height</label>
                <div className="flex gap-4 mt-2">
                  <select
                    name="feet"
                    value={formData.feet}
                    onChange={handleFeetChange}
                    required
                    className="w-1/2 p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Feet</option>
                    {[...Array(6)].map((_, i) => (
                      <option key={i} value={i + 3}>{i + 3}</option>
                    ))}
                  </select>
                  <select
                    name="inches"
                    value={formData.inches}
                    onChange={handleInchesChange}
                    required
                    className="w-1/2 p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Inches</option>
                    {[...Array(12)].map((_, i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-800">Mother Language</label>
                <select
                  name="mother_language"
                  value={formData.mother_language}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Select</option>
                  {languageOptions.map((lang, idx) => (
                    <option key={idx} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-800">Body Type</label>
                <select
                  name="body_type"
                  value={formData.body_type}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Select</option>
                  <option value="Light">Light</option>
                  <option value="Large">Large</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-800">Complexion</label>
                <select
                  name="complexion"
                  value={formData.complexion}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Select</option>
                  <option value="Dark">Dark</option>
                  <option value="White">White</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">Physical Status</label>
                <select
                  name="physical_status"
                  value={formData.physical_status}
                  onChange={handleChange}
                  required
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Select</option>
                  <option value="NO,I Well">NO, I am Well</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>

              {formData.physical_status === 'Yes' && (
                <div>
                  <label className="text-sm font-semibold text-gray-800">Physical Reason</label>
                  <input
                    type="text"
                    name="physical_reason"
                    value={formData.physical_reason}
                    onChange={handleChange}
                    required
                    className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
                  />
                </div>
              )}
            </div>
            <div className="text-center pt-6">
              <button
                type="submit"
                disabled={loading}
                className={`px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg shadow-lg transition duration-300 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
