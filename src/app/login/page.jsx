'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import zxcvbn from 'zxcvbn';
import { Loader2, Eye, EyeOff, Heart, Users, Shield, Star, Crown, Sparkles, CheckCircle } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import 'react-toastify/dist/ReactToastify.css';
import './login.css';

// Your Exact Color Palette from the Image
const colorTheme = {
  darkBrown: '#7B4019',     // Primary dark brown from your palette
  orange: '#FF8700',        // Bright orange from your palette
  peach: '#FFC07F',         // Soft peach from your palette
  cream: '#FFF3B0',         // Light cream from your palette
  white: '#FFFFFF',
  gradientPrimary: 'linear-gradient(135deg, #7B4019 0%, #FF8700 50%, #FFC07F 100%)',
  gradientSecondary: 'linear-gradient(135deg, #FF8700 0%, #FFC07F 100%)',
  gradientSoft: 'linear-gradient(135deg, #FFF3B0 0%, #FFFFFF 100%)',
  gradientCTA: 'linear-gradient(135deg, #7B4019 0%, #FF8700 100%)',
  shadow: '0 20px 60px rgba(123, 64, 25, 0.3)',
  glowOrange: '0 0 30px rgba(255, 135, 0, 0.3)',
  glowPeach: '0 0 20px rgba(255, 192, 127, 0.4)'
};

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
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const router = useRouter();

  const testimonials = [
    { 
      name: "Priya & Arjun", 
      text: "Found our perfect match through SoulLink! The platform's security gave us confidence.", 
      location: "Mumbai", 
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    { 
      name: "Sarah & Michael", 
      text: "The privacy features and genuine profiles made all the difference in our journey.", 
      location: "Bangalore", 
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    { 
      name: "Anita & Raj", 
      text: "Professional service with verified matches. We couldn't be happier!", 
      location: "Chennai", 
      rating: 5,
      image: "/api/placeholder/60/60"
    }
  ];

  const stats = [
    { icon: Users, number: "50K+", label: "Active Members", color: colorTheme.orange },
    { icon: Heart, number: "12K+", label: "Success Stories", color: colorTheme.peach },
    { icon: Shield, number: "98%", label: "Privacy Protected", color: colorTheme.darkBrown },
    { icon: Star, number: "4.9", label: "User Rating", color: colorTheme.orange }
  ];

  const features = [
    { icon: Shield, title: "100% Verified Profiles", desc: "All profiles are manually verified for authenticity" },
    { icon: Heart, title: "Smart Matching", desc: "AI-powered compatibility matching system" },
    { icon: Users, title: "Trusted Community", desc: "Join thousands of verified members" }
  ];

  // CTA sections data
  const ctaSections = [
    {
      title: "Premium Matchmaking",
      description: "Access exclusive features and personalized matchmaking services",
      image: "/login/lo3.jpg",
      position: "bg-left"
    },
    {
      title: "Find Your Perfect Match",
      description: "Join thousands who found their life partner through our trusted platform",
      image: "/login/lo2.jpg",
      position: "bg-center"
    },
    {
      title: "Success Stories",
      description: "Read inspiring stories from couples who found love through us",
      image: "/login/lo4.jpg",
      position: "bg-right"
    }
  ];

  useEffect(() => {
    if (error) {
      toast.error(error);
      setError('');
    }
  }, [error]);

  useEffect(() => {
    setIsClient(true);
    const timer = setTimeout(() => {
      const firstInput = document.querySelector('input[name="email"]');
      if (firstInput) firstInput.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, [isLogin]);

  useEffect(() => {
    const interval = setInterval(() => {
       setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (success && isLogin) {
      setTimeout(() => router.push('/'), 1000);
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
    setFocusedField('');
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

  const handleSocialLogin = async (provider) => {
    toast.info(`${provider} login will be implemented soon!`);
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

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      toast.success(`${isLogin ? 'Logged in' : 'Registered'} successfully! 💕`);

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
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const strengthLabel = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColor = [
    `bg-red-500`, 
    `bg-orange-400`, 
    `bg-yellow-400`, 
    `bg-blue-500`, 
    `bg-green-500`
  ];

  return (
    <>
      <ToastContainer position="top-right" theme="colored" />
      
      <div className="min-h-screen auth-background relative overflow-hidden">
        {/* Enhanced Animated Background Elements */}
        <div 
          className="absolute w-80 h-80 rounded-full -top-20 -left-20 animate-float opacity-60"
          style={{ 
            background: `radial-gradient(circle, ${colorTheme.orange}40 0%, ${colorTheme.peach}20 70%, transparent 100%)`,
            filter: 'blur(40px)'
          }}
        ></div>
        <div 
          className="absolute w-96 h-96 rounded-full -bottom-20 -right-20 animate-float-delayed opacity-60"
          style={{ 
            background: `radial-gradient(circle, ${colorTheme.peach}40 0%, ${colorTheme.cream}20 70%, transparent 100%)`,
            filter: 'blur(40px)'
          }}
        ></div>
        <div 
          className="absolute w-64 h-64 rounded-full top-20 left-1/2 transform -translate-x-1/2 animate-pulse opacity-40"
          style={{ 
            background: `radial-gradient(circle, ${colorTheme.darkBrown}20 0%, transparent 70%)`,
            filter: 'blur(30px)'
          }}
        ></div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen gap-12">
            
            {/* Left Side - Enhanced Branding */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 space-y-8"
            >
              {/* Hero Section */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center justify-center lg:justify-start mb-6"
                >
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mr-4"
                    style={{ background: colorTheme.gradientPrimary }}
                  >
                    <Crown className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 
                      className="text-5xl lg:text-7xl font-bold mb-2"
                      style={{ 
                        background: colorTheme.gradientPrimary,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      SoulLink
                    </h1>
                    <p className="text-lg font-medium" style={{ color: colorTheme.darkBrown }}>
                     Where Soulmates Meet, Effortlessly
                    </p>
                  </div>
                </motion.div>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl lg:text-5xl font-bold mb-4"
                  style={{ color: colorTheme.darkBrown }}
                >
                  Find Your Perfect Life Partner 💕
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl mb-8"
                  style={{ color: colorTheme.darkBrown }}
                >
                  Join thousands of happy couples who found eternal love through our trusted, secure matrimony platform.
                </motion.p>
              </div>

              {/* Enhanced Stats */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index} 
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="stat-card text-center relative overflow-hidden"
                    style={{
                      background: colorTheme.gradientSoft,
                      border: `2px solid ${colorTheme.peach}`,
                      boxShadow: colorTheme.shadow
                    }}
                  >
                    <div className="absolute inset-0 opacity-10" style={{ background: colorTheme.gradientPrimary }}></div>
                    <div className="relative z-10 p-6">
                      <stat.icon 
                        className="w-10 h-10 mx-auto mb-3" 
                        style={{ color: stat.color }}
                      />
                      <div className="text-3xl font-bold mb-1" style={{ color: colorTheme.darkBrown }}>
                        {stat.number}
                      </div>
                      <div className="text-sm font-medium" style={{ color: colorTheme.darkBrown }}>
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Enhanced CTA Sections */}
              <div className="space-y-8">
                {ctaSections.map((cta, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + (index * 0.2) }}
                    className="relative overflow-hidden rounded-2xl group"
                    style={{
                      height: '220px',
                      boxShadow: colorTheme.shadow
                    }}
                  >
                    {/* Background Image */}
                    <Image
                      src={cta.image}
                      alt={cta.title}
                      fill
                      className={`object-cover transition-all duration-500 group-hover:scale-105 ${cta.position}`}
                      quality={100}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#7B4019]/90 via-[#7B4019]/70 to-[#FF8700]/60"></div>
                    
                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col justify-center p-8 text-white">
                      <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{cta.title}</h3>
                      <p className="mb-4 drop-shadow-md">{cta.description}</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="self-start px-6 py-3 rounded-xl font-semibold text-lg transition-all duration-300"
                        style={{
                          background: colorTheme.gradientSecondary,
                          boxShadow: colorTheme.glowOrange
                        }}
                      >
                        {cta.buttonText}
                      </motion.button>
                    </div>
                    
                    {/* Floating Elements */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm animate-float opacity-60"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm animate-float-delayed opacity-40"></div>
                  </motion.div>
                ))}
              </div>

              {/* Enhanced Testimonial */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="testimonial-card relative overflow-hidden"
                style={{
                  background: colorTheme.gradientSoft,
                  border: `2px solid ${colorTheme.peach}`,
                  boxShadow: colorTheme.glowPeach
                }}
              >
                <div className="absolute inset-0 opacity-5" style={{ background: colorTheme.gradientPrimary }}></div>
                <div className="relative z-10 p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTestimonial}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="flex mb-4">
                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" style={{ color: colorTheme.orange }} />
                        ))}
                      </div>
                      <p className="text-lg italic mb-4" style={{ color: colorTheme.darkBrown }}>
                        "{testimonials[currentTestimonial].text}"
                      </p>
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-12 h-12 rounded-full overflow-hidden border-2"
                          style={{ borderColor: colorTheme.orange }}
                        >
                          <Image
                            src={testimonials[currentTestimonial].image}
                            alt="Testimonial"
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-lg" style={{ color: colorTheme.darkBrown }}>
                            {testimonials[currentTestimonial].name}
                          </p>
                          <p className="text-sm" style={{ color: colorTheme.orange }}>
                            📍 {testimonials[currentTestimonial].location}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Enhanced Auth Form */}
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 max-w-md w-full"
            >
              <div 
                className="auth-form-container relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${colorTheme.white} 0%, ${colorTheme.cream}30 100%)`,
                  border: `3px solid ${colorTheme.peach}`,
                  boxShadow: colorTheme.shadow
                }}
              >
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10" style={{ background: colorTheme.gradientPrimary, borderRadius: '0 0 0 100%' }}></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 opacity-10" style={{ background: colorTheme.gradientSecondary, borderRadius: '0 100% 0 0' }}></div>
                
                <div className="relative z-10 p-8">
                  {/* Enhanced Form Header */}
                  <div className="text-center mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                      className="w-20 h-20 mx-auto mb-6 relative"
                      style={{ background: colorTheme.gradientPrimary }}
                    >
                      <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                        <Heart className="w-10 h-10" style={{ color: colorTheme.orange }} />
                      </div>
                      <div className="absolute -top-1 -right-1">
                        <Sparkles className="w-6 h-6" style={{ color: colorTheme.cream }} />
                      </div>
                    </motion.div>
                    <h2 className="text-3xl font-bold mb-3" style={{ color: colorTheme.darkBrown }}>
                      {isLogin ? 'Welcome Back! 👋' : 'Begin Your Journey ✨'}
                    </h2>
                    <p className="text-lg" style={{ color: colorTheme.darkBrown }}>
                      {isLogin 
                        ? 'Continue your search for your soulmate' 
                        : 'Create your profile and find your perfect match'
                      }
                    </p>
                  </div>

                  {/* Enhanced Social Login Buttons */}
                  <div className="space-y-4 mb-8">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSocialLogin('Google')}
                      className="social-button w-full flex items-center justify-center space-x-3 py-4 px-6 transition-all duration-300"
                      style={{
                        background: colorTheme.white,
                        border: `2px solid ${colorTheme.peach}`,
                        borderRadius: '16px'
                      }}
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span className="font-semibold text-lg" style={{ color: colorTheme.darkBrown }}>
                        Continue with Google
                      </span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSocialLogin('Facebook')}
                      className="social-button w-full flex items-center justify-center space-x-3 py-4 px-6 text-white font-semibold text-lg transition-all duration-300"
                      style={{
                        background: colorTheme.gradientSecondary,
                        borderRadius: '16px',
                        boxShadow: colorTheme.glowOrange
                      }}
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      <span>Continue with Facebook</span>
                    </motion.button>
                  </div>

                  <div className="relative mb-8">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t-2" style={{ borderColor: colorTheme.peach }}></div>
                    </div>
                    <div className="relative flex justify-center text-base">
                      <span className="px-4 font-medium" style={{ background: colorTheme.white, color: colorTheme.darkBrown }}>
                        Or continue with email
                      </span>
                    </div>
                  </div>

                  {/* Enhanced Status Messages */}
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mb-6 p-4 border-2 border-red-200 rounded-2xl text-red-700 text-base font-medium"
                        style={{ background: 'rgba(254, 226, 226, 0.8)' }}
                      >
                        {error}
                      </motion.div>
                    )}
                    {success && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mb-6 p-4 border-2 rounded-2xl text-base font-medium flex items-center space-x-3"
                        style={{ 
                          background: `${colorTheme.cream}80`,
                          borderColor: colorTheme.orange,
                          color: colorTheme.darkBrown 
                        }}
                      >
                        <CheckCircle className="w-5 h-5" style={{ color: colorTheme.orange }} />
                        <span>
                          {isLogin ? 'Login successful! Redirecting...' : 'Registration successful! Setting up your profile...'}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Enhanced Main Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Field */}
                    <div className="space-y-3">
                      <label className="text-base font-bold flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                        <span>Email Address</span>
                        <span style={{ color: colorTheme.orange }}>*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter your email address"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField('')}
                          className={`enhanced-input w-full px-6 py-4 text-lg rounded-2xl transition-all duration-300 ${
                            focusedField === 'email' ? 'focused' : ''
                          }`}
                          style={{
                            border: `3px solid ${focusedField === 'email' ? colorTheme.orange : colorTheme.peach}`,
                            background极客时间: colorTheme.white,
                            color: colorTheme.darkBrown,
                            boxShadow: focusedField === 'email' ? colorTheme.glowOrange : 'none'
                          }}
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y极客时间3">
                      <label className="text-base font-bold flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                        <span>Password</span>
                        <span style={{ color: colorTheme.orange }}>*</span>
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          placeholder="Enter your password"
                          required
                          value={formData.password}
                          onChange={handlePasswordChange}
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => setFocusedField('')}
                          className={`enhanced-input w-full px-6 py-4 pr-14 text-lg rounded-2xl transition-all duration-300 ${
                            focusedField === 'password' ? 'focused' : ''
                          }`}
                          style={{
                            border: `3px solid ${focusedField === 'password' ? colorTheme.orange : colorTheme.peach}`,
                            background: colorTheme.white,
                            color: colorTheme.darkBrown,
                            boxShadow: focusedField === 'password' ? colorTheme.glowOrange : 'none'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 transition-colors duration-200"
                          style={{ color: colorTheme.darkBrown }}
                        >
                          {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                        </button>
                      </div>

                      {/* Enhanced Password Strength Indicator */}
                      {!isLogin && formData.password && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium" style={{ color: colorTheme.darkBrown }}>
                              Password strength:
                            </span>
                            <span 
                              className={`text-sm font-bold ${
                                passwordStrength < 2 ? 'text-red-500' : 
                                passwordStrength < 4 ? 'text-yellow-500' : 'text-green-500'
                              }`}
                            >
                              {strengthLabel[passwordStrength]}
                            </span>
                          </div>
                          <div className="flex space-x-2">
                            {[0, 1, 2, 3, 4].map((index) => (
                              <div
                                key={index}
                                className={`h-3 flex-1 rounded-full transition-all duration-300 ${
                                  index <= passwordStrength ? strengthColor[passwordStrength] : 'bg-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Registration Fields */}
                    {!isLogin && (
                      <AnimatePresence>
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-6"
                        >
                          {/* Mobile Field */}
                          <div className="space-y-3">
                            <label className="text-base font-bold flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                              <span>Mobile Number</span>
                              <span style={{ color: colorTheme.orange }}>*</span>
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              placeholder="Enter your mobile number"
                              required
                              value={formData.mobile}
                              onChange={handleChange}
                              onFocus={() => setFocusedField('mobile')}
                              onBlur={() => setFocusedField('')}
                              className={`enhanced-input w-full px-6 py-4 text-lg rounded-2xl transition-all duration-300 ${
                                focusedField === 'mobile' ? 'focused' : ''
                              }`}
                              style={{
                                border: `3px solid ${focusedField === 'mobile' ? colorTheme.orange : colorTheme.peach}`,
                                background: colorTheme.white,
                                color: colorTheme.darkBrown,
                                boxShadow: focusedField === 'mobile' ? colorTheme.glowOrange : 'none'
                              }}
                            />
                          </div>

                          {/* Relation Field */}
                          <div className="space-y-3">
                            <label className="text-base font-bold flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                              <span>Creating Profile For</span>
                              <span style={{ color: colorTheme.orange }}>*</span>
                            </label>
                            <select
                              name="choosetherelative"
                              value={formData.choosetherelative}
                              onChange={handleChange}
                              required
                              onFocus={() => setFocusedField('relation')}
                              onBlur={() => setFocusedField('')}
                              className={`enhanced-input w-full px-6 py-4 text-lg rounded-2xl transition-all duration-300 ${
                                focusedField === 'relation' ? 'focused' : ''
                              }`}
                              style={{
                                border: `3px solid ${focusedField === 'relation' ? colorTheme.orange : colorTheme.peach}`,
                                background: colorTheme.white,
                                color: colorTheme.darkBrown,
                                boxShadow: focusedField === 'relation' ? colorTheme.glowOrange : 'none'
                              }}
                            >
                              <option value="">Select relationship</option>
                              <option value="My Self">Myself</option>
                              <option value="Son">Son</option>
                              <option value="Daughter">Daughter</option>
                              <option value="Brother">Brother</option>
                              <option value="Friend">Friend</option>
                              <option value="broker">Broker</option>
                            </select>
                          </div>

                          {/* Enhanced Gender Selection */}
                          {(formData.choosetherelative === 'My Self' ||
                            formData.choosetherelative === 'broker' ||
                            formData.choosetherelative === 'Friend') && (
                            <div className="space-y-3">
                              <label className="text-base font-bold flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                                <span>Gender</span>
                                <span style={{ color: colorTheme.orange }}>*</span>
                              </label>
                              <div className="grid grid-cols-2 gap-4">
                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  className={`py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 ${
                                    formData.gender === 'Male' ? 'selected' : ''
                                  }`}
                                  style={{
                                    border: `3px solid ${formData.gender === 'Male' ? colorTheme.orange : colorTheme.peach}`,
                                    background: formData.gender === 'Male' ? `${colorTheme.orange}20` : colorTheme.white,
                                    color: formData.gender === 'Male' ? colorTheme.darkBrown : colorTheme.darkBrown,
                                    boxShadow: formData.gender === 'Male' ? colorTheme.glowOrange : 'none'
                                  }}
                                  onClick={() => setFormData({ ...formData, gender: 'Male' })}
                                >
                                  👨 Male
                                </motion.button>
                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  className={`py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 ${
                                    formData.gender === 'Female' ? 'selected' : ''
                                  }`}
                                  style={{
                                    border: `3px solid ${formData.gender === 'Female' ? colorTheme.orange : colorTheme.peach}`,
                                    background: formData.gender === 'Female' ? `${colorTheme.orange}20` : colorTheme.white,
                                    color: formData.gender === 'Female' ? colorTheme.darkBrown : colorTheme.darkBrown,
                                    boxShadow: formData.gender === 'Female' ? colorTheme.glowOrange : 'none'
                                  }}
                                  onClick={() => setFormData({ ...formData, gender: 'Female' })}
                                >
                                  👩 Female
                                </motion.button>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    )}

                    {/* Enhanced Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.02 }}
                      whileTap={{ scale: loading ? 1 : 0.98 }}
                      className="submit-button w-full py-5 px-6 font-bold text-xl rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        background: colorTheme.gradientPrimary,
                        color: colorTheme.white,
                        boxShadow: loading ? 'none' : colorTheme.shadow
                      }}
                    >
                      {loading && <Loader2 className="animate-spin w-6 h-6" />}
                      <span>{loading ? 'Please wait...' : isLogin ? '🚀 Sign In' : '✨ Create Account'}</span>
                    </motion.button>

                    {/* Enhanced Forgot Password */}
                    {isLogin && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => {
                            const email = prompt("Enter your email to receive reset instructions:");
                            if (email) {
                              toast.info(`Password reset link sent to: ${email}`);
                            }
                          }}
                          className="text-base font-semibold transition-all duration-200 hover:underline"
                          style={{ color: colorTheme.orange }}
                        >
                          🔑 Forgot your password?
                        </button>
                      </div>
                    )}
                  </form>

                  {/* Enhanced Toggle Form */}
                  <div className="mt-10 text-center">
                    <p className="text-lg mb-4" style={{ color: colorTheme.darkBrown }}>
                      {isLogin ? "Don't have an account?" : "Already have an account?"}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleForm}
                      className="text-xl font-bold transition-all duration-200 hover:underline"
                      style={{ color: colorTheme.orange }}
                    >
                      {isLogin ? '✨ Create New Account' : '🚀 Sign In Instead'}
                    </motion.button>
                  </div>

                  {/* Enhanced Trust Indicators */}
                  <div className="mt-8 flex items-center justify-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                      <Shield className="w-4 h-4" />
                      <span className="font-medium">Secure</span>
                    </div>
                    <div className="flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                      <Heart className="w-4 h-4" />
                      <span className="font-medium">Trusted</span>
                    </div>
                    <div className="flex items-center space-x-2" style={{ color: colorTheme.darkBrown }}>
                      <Users className="w-4 h-4" />
                      <span className="font-medium">50K+ Members</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
