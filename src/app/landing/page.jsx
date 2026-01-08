'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';



// Updated Color Theme with Your Exact Colors
const colorTheme = {
  darkBrown: '#7B4019',
  orange: '#FF7D29',
  lightOrange: '#FFBF78',
  cream: '#FFEEA9',
  white: '#FFFFFF',
  black: '#1A1A1A',
  gradientPrimary: 'linear-gradient(135deg, #7B4019 0%, #FF7D29 50%, #FFBF78 100%)',
  gradientSecondary: 'linear-gradient(135deg, #FF7D29 0%, #FFBF78 100%)',
  gradientSoft: 'linear-gradient(135deg, #FFEEA9 0%, #FFFFFF 100%)',
  gradientHero: 'linear-gradient(135deg, #7B4019 0%, #FF7D29 50%, #FFBF78 100%)',
  gradientCard: 'linear-gradient(135deg, #FFBF78 0%, #FFEEA9 50%, #FFFFFF 100%)',
  shadow: '0 20px 60px rgba(123, 64, 25, 0.3)',
  glowOrange: '0 0 30px rgba(255, 125, 41, 0.4)',
  glowLight: '0 0 20px rgba(255, 191, 120, 0.4)'
};

// Enhanced testimonials
const testimonials = [
  {
    name: "Anjali & Rohit",
    text: "We met here and got married last year. The AI matching was incredibly accurate!",
    emoji: "💑",
    location: "Mumbai",
    date: "Married Dec 2023",
    verified: true,
    rating: 5
  },
  {
    name: "Kavitha & Arjun", 
    text: "Privacy controls made us feel safe. Found my perfect match in just 2 months!",
    emoji: "💍",
    location: "Bangalore",
    date: "Engaged Oct 2023",
    verified: true,
    rating: 5
  },
  {
    name: "Priya & Suresh",
    text: "The compatibility algorithm works perfectly. Highly recommended!",
    emoji: "🔒",
    location: "Chennai",
    date: "Married Jan 2024",
    verified: true,
    rating: 5
  }
];

// Enhanced features
const advancedFeatures = [
  {
    icon: "🤖",
    title: "AI Matchmaking 3.0",
    desc: "Next-gen AI analyzes 100+ compatibility factors for perfect matches with 94% accuracy rate.",
    details: ["Behavioral pattern analysis", "Lifestyle compatibility", "Future goals alignment", "Cultural preferences"],
    badge: "NEW"
  },
  {
    icon: "🔒",
    title: "Military-Grade Security",
    desc: "Bank-level encryption protects your data. Complete privacy control with verified profiles only.",
    details: ["256-bit encryption", "2FA authentication", "Profile visibility controls", "Secure photo sharing"],
    badge: "SECURE"
  },
  {
    icon: "💬",
    title: "Smart Communication Hub",
    desc: "AI-powered conversation starters, real-time translation, and video calling in 15+ languages.",
    details: ["Video calling", "Voice messages", "AI chat assistance", "Language translation"],
    badge: "POPULAR"
  },
  {
    icon: "🛡️",
    title: "Triple Verification System",
    desc: "Multi-layer verification ensures 100% authentic profiles. Background checks included.",
    details: ["Document verification", "Photo authentication", "Background checks", "Professional verification"],
    badge: "TRUSTED"
  }
];

// Stats data
const stats = [
  { icon: "👥", value: 75000, label: "Active Members", suffix: "+", trend: "+12%" },
  { icon: "❤️", value: 18500, label: "Success Stories", suffix: "+", trend: "+25%" },
  { icon: "🔔", value: 24, label: "Hour Support", suffix: "/7", trend: "24/7" },
  { icon: "⭐", value: 4.9, label: "User Rating", suffix: "/5", trend: "98% satisfaction" }
];

// Trust indicators
const trustIndicators = [
  { icon: "🏆", text: "Award-winning platform", desc: "Best Matrimony App 2024" },
  { icon: "🔐", text: "Data protected", desc: "ISO 27001 certified" },
  { icon: "✅", text: "100% verified profiles", desc: "Manual verification process" },
  { icon: "🌟", text: "4.9/5 rating", desc: "50,000+ reviews" }
];

// Enhanced floating elements
function EnhancedFloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ 
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1200,
            y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 800,
            opacity: 0
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 0.3
          }}
          style={{
            fontSize: `${0.8 + Math.random() * 0.6}rem`,
            color: colorTheme.lightOrange
          }}
        >
          {['💕', '💖', '💘', '💝', '💗', '💓', '🌹', '💍'][Math.floor(Math.random() * 8)]}
        </motion.div>
      ))}
    </div>
  );
}
// Enhanced CTA Image Banner Component
function OptimizedCtaBanner({ src, alt, title, subtitle, ctaText, ctaLink, features, position = "center" }) {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div 
      ref={ref}
      className="relative w-full max-w-7xl mx-auto mb-20 group"
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div 
        className="relative rounded-3xl overflow-hidden shadow-2xl border-2 bg-gradient-to-br"
        style={{
          borderColor: colorTheme.lightOrange,
          background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.lightOrange}40 100%)`
        }}
      >
        {/* Background Image */}
        <div className="relative h-[400px] lg:h-[500px]">
          <img
            src={src}
            alt={alt}
            className={`w-full h-full object-cover transition-all duration-700 ${
              imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            } group-hover:scale-110`}
              onLoad={() => setImageLoaded(true)}
          />
          
          {/* Enhanced Gradient Overlay */}
          <div 
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${colorTheme.darkBrown}80 0%, transparent 50%, ${colorTheme.orange}60 100%)`
            }}
            />
            
          {/* Trust Badge */}
          <div 
            className="absolute top-6 left-6 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2"
            style={{ background: colorTheme.darkBrown }}
          >
            <span>✅</span>
            <span>Verified Platform</span>
          </div>
          
          {/* Content Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-2xl px-6">
              <motion.h3 
                className="text-3xl lg:text-5xl font-bold mb-4 drop-shadow-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
              >
                {title}
              </motion.h3>
              <motion.p 
                className="text-lg lg:text-xl mb-6 drop-shadow-lg opacity-90"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                {subtitle}
              </motion.p>
              
              {/* Feature highlights */}
              {features && (
                <motion.div 
                  className="flex flex-wrap justify-center gap-4 mb-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 }}
                >
                  {features.map((feature, idx) => (
                    <div 
                      key={idx} 
                      className="backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium"
                      style={{ background: `${colorTheme.cream}40` }}
                    >
                      {feature}
                    </div>
                  ))}
                </motion.div>
              )}
              
              {/* Enhanced CTA Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 }}
              >
                <Link href={ctaLink || "/register"}>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Enhanced navigation header
function NavigationHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md shadow-lg' : ''
      }`}
      style={{ 
        background: isScrolled ? `${colorTheme.white}95` : 'transparent'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: colorTheme.gradientPrimary }}
              >
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span 
                className="text-2xl font-bold"
                style={{ color: isScrolled ? colorTheme.darkBrown : colorTheme.white }}
              >
                SoulLink
              </span>
            </div>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <button 
                className="px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  color: isScrolled ? colorTheme.darkBrown : colorTheme.white,
                  border: `2px solid ${isScrolled ? colorTheme.darkBrown : colorTheme.white}`
                }}
              >
                Login
              </button>
            </Link>
            {/* Signup Button */}
            <Link href="/signup">
              <button 
                className="px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  color: isScrolled ? colorTheme.white : colorTheme.darkBrown,
                  background: isScrolled ? colorTheme.darkBrown : colorTheme.white,
                  border: `2px solid ${isScrolled ? colorTheme.darkBrown : colorTheme.white}`,
                  marginLeft: 8
                }}
              >
                Signup
              </button>
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

// Animated counter component
function AnimatedCounter({ end, duration = 2000, suffix = "", trend }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          let start = 0;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (counterRef.current) {
      observer.observe(counterRef.current);
    }
    return () => observer.disconnect();
  }, [end, duration, isVisible]);

  return (
    <div ref={counterRef}>
      <span className="font-bold text-3xl" style={{ color: colorTheme.orange }}>
        {count.toLocaleString()}{suffix}
      </span>
      {trend && (
        <div className="text-xs font-medium mt-1" style={{ color: colorTheme.darkBrown }}>
          {trend}
        </div>
      )}
    </div>
  );
}

// Enhanced stats card
function EnhancedStatCard({ stat, index }) {
  return (
    <motion.div 
      className="backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105"
      style={{ 
        background: `${colorTheme.white}95`,
        border: `1px solid ${colorTheme.lightOrange}`
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <div className="text-center">
        <motion.div 
          className="text-4xl mb-3"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          {stat.icon}
        </motion.div>
        <AnimatedCounter end={stat.value} suffix={stat.suffix} trend={stat.trend} />
        <p className="text-sm mt-1 font-medium" style={{ color: colorTheme.darkBrown }}>{stat.label}</p>
      </div>
    </motion.div>
  );
}

// Feature card component
function ModernFeatureCard({ feature, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <motion.div 
      className="group relative overflow-hidden bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 cursor-pointer"
      style={{ borderColor: colorTheme.lightOrange, border: '1px solid' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsExpanded(!isExpanded)}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      {feature.badge && (
        <div 
          className="absolute top-4 right-4 text-white px-3 py-1 rounded-full text-xs font-bold z-10"
          style={{ background: colorTheme.orange }}
        >
          {feature.badge}
        </div>
      )}
      
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ background: colorTheme.gradientCard }}
      />
      
      <div className="relative p-8">
        <motion.div 
          className="text-6xl mb-4"
          animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
        >
          {feature.icon}
        </motion.div>
        
        <h3 
          className="text-2xl font-bold mb-3 group-hover:transition-colors"
          style={{ color: colorTheme.darkBrown }}
        >
          {feature.title}
        </h3>
        <p className="leading-relaxed mb-4" style={{ color: colorTheme.darkBrown }}>
          {feature.desc}
        </p>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2 mt-4 pt-4"
              style={{ borderTop: `1px solid ${colorTheme.lightOrange}` }}
            >
              {feature.details.map((detail, idx) => (
                <motion.div 
                  key={idx} 
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colorTheme.orange }}
                  />
                  <span className="text-sm" style={{ color: colorTheme.darkBrown }}>{detail}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        <div 
          className="absolute bottom-4 right-4 transform group-hover:translate-x-1 transition-transform"
          style={{ color: colorTheme.orange }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
// Testimonial component
function VerifiedTestimonial({ testimonial, isActive, onClick }) {
  return (
    <motion.div 
      className={`bg-white rounded-2xl p-6 shadow-lg cursor-pointer transition-all duration-500 ${
        isActive ? 'scale-105 shadow-2xl' : 'hover:shadow-xl'
      }`}
      style={{ 
        border: isActive ? `2px solid ${colorTheme.orange}` : `1px solid ${colorTheme.lightOrange}`
      }}
      onClick={onClick}
      whileHover={{ y: -3 }}
    >
      <div className="flex items-start space-x-4">
        <div className="relative">
          <div className="text-4xl">{testimonial.emoji}</div>
          {testimonial.verified && (
            <div 
              className="absolute -top-1 -right-1 rounded-full w-4 h-4 flex items-center justify-center"
              style={{ background: colorTheme.darkBrown }}
            >
              <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
        <div className="flex-1">
          <p className="italic mb-3 leading-relaxed" style={{ color: colorTheme.darkBrown }}>
            "{testimonial.text}"
          </p>
          
          <div className="flex items-center space-x-1 mb-2">
            {[...Array(testimonial.rating)].map((_, i) => (
              <span key={i} className="text-yellow-400">⭐</span>
            ))}
          </div>
          
          <div className="flex justify-between items-end">
            <div>
              <p className="font-semibold flex items-center space-x-1" style={{ color: colorTheme.orange }}>
                <span>{testimonial.name}</span>
                {testimonial.verified && <span style={{ color: colorTheme.darkBrown }}>✓</span>}
              </p>
              <p className="text-xs" style={{ color: colorTheme.darkBrown }}>{testimonial.location}</p>
            </div>
            <p className="text-xs" style={{ color: colorTheme.lightOrange }}>{testimonial.date}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
function TrustSection() {
  return (
    <section 
      className="w-full py-16"
      style={{ background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.lightOrange}30 100%)` }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colorTheme.darkBrown }}>Trusted by Thousands</h2>
          <p className="text-xl" style={{ color: colorTheme.darkBrown }}>Your safety and privacy are our top priorities</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustIndicators.map((indicator, index) => (
            <motion.div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-3">{indicator.icon}</div>
              <h3 className="font-bold text-sm mb-1" style={{ color: colorTheme.darkBrown }}>{indicator.text}</h3>
              <p className="text-xs" style={{ color: colorTheme.darkBrown }}>{indicator.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
// Main landing page component
export default function EnhancedSoulLinkLanding() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [showChatWidget, setShowChatWidget] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => setShowChatWidget(true), 10000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <main 
      className="min-h-screen overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.lightOrange}30 20%, ${colorTheme.cream} 100%)` }}
    >
      {/* Global Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px ${colorTheme.glowOrange}; }
          50% { box-shadow: 0 0 40px ${colorTheme.glowOrange}; }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient { 
          background-size: 400% 400%;
          animation: gradientShift 8s ease infinite;
        }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
      `}</style>

      {/* Navigation Header */}
      <NavigationHeader />

      {/* Floating Elements */}
      {isClient && <EnhancedFloatingElements />}

      <div className="relative flex flex-col items-center px-4">
       
        {/* Hero Section */}
{/* Hero Section */}
<section
  className="relative w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-12"
  style={{
    background: colorTheme.gradientHero,
    minHeight: '340px',
  }}
>
  {/* Floating background elements */}
  <div className="absolute inset-0 opacity-20 pointer-events-none">
    <div
      className="absolute top-20 left-20 w-32 h-32 rounded-full animate-float"
      style={{
        background: `linear-gradient(135deg, ${colorTheme.lightOrange}60 0%, ${colorTheme.orange}30 100%)`,
      }}
    />
    <div
      className="absolute bottom-40 right-20 w-24 h-24 rounded-full animate-float"
      style={{
        background: `linear-gradient(135deg, ${colorTheme.orange}60 0%, ${colorTheme.lightOrange}30 100%)`,
        animationDelay: '2s',
      }}
    />
  </div>
  {/* Main content */}
  <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
    <motion.div
      className="inline-flex items-center space-x-2 backdrop-blur-sm rounded-full px-6 py-3 text-white mb-8"
      style={{ background: `${colorTheme.darkBrown}40` }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <span style={{ color: colorTheme.cream }}>✅</span>
      <span className="font-medium">Trusted by 75,000+ verified members</span>
    </motion.div>

    <motion.h1
      className="text-6xl md:text-8xl font-extrabold mb-8 text-white drop-shadow-2xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <span
        className="bg-gradient-to-r bg-clip-text text-transparent animate-gradient"
        style={{
          backgroundImage: `linear-gradient(135deg, ${colorTheme.white} 0%, ${colorTheme.cream} 50%, ${colorTheme.lightOrange} 100%)`,
        }}
      >
        SoulLink
      </span>
      <br />
      <span className="text-4xl md:text-6xl">Where Hearts Connect ✨</span>
    </motion.h1>
    <motion.p
      className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed drop-shadow-lg"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      Experience the future of matrimony with AI-powered matchmaking, military-grade security,
      and meaningful connections. Join 18,500+ success stories.
    </motion.p>
    <motion.div
      className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24" // ⬅️ Added margin bottom here
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.0 }}
    >
      <Link href="/login">
        <button
          className="group relative px-12 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 animate-pulse-glow overflow-hidden"
          style={{
            background: colorTheme.white,
            color: colorTheme.darkBrown,
          }}
        >
          <span className="relative z-10 flex items-center space-x-3">
            <span>Start Free Today</span>
            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.lightOrange} 100%)`
            }}
          />
        </button>
      </Link>
    </motion.div>
    <motion.div
      className="mt-12 text-white/80 text-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
    >
      <p>⭐⭐⭐⭐⭐ Rated 4.9/5 by 50,000+ users</p>
    </motion.div>
  </div>
</section>
{/* Stats Section - Removed `-mt-20` to fix overlap */}
<section className="w-full max-w-6xl mx-auto mt-6 relative z-20 mb-20">
</section>
        {/* Stats Section */}
       <section className="w-full max-w-6xl mx-auto -mt-20 relative z-20 mb-20">
  <div
    className="flex flex-wrap justify-center gap-6"
    style={{
      maxWidth: 1100,
      margin: "0 auto",
      padding: "0 16px",
    }}
  >
    {stats.map((stat, index) => (
      <div
        key={index}
        className="flex-1 min-w-[220px] max-w-[260px] flex flex-col items-center"
        style={{
          background: "rgba(255,255,255,0.95)",
          borderRadius: 18,
          boxShadow: "0 2px 12px #ff660033",
          padding: "32px 18px",
          margin: 0,
        }}
      >
        <EnhancedStatCard stat={stat} index={index} />
      </div>
    ))}
  </div>
</section>
        {/* First CTA Banner */}
        <OptimizedCtaBanner
          src="/matrimony/1.jpg"
          alt="SoulLink Matrimony - Find Your Perfect Life Partner"
          title="Your Perfect Match Awaits"
          subtitle="Join thousands who found love through our AI-powered platform with 94% success rate"
          features={["AI Matching", "Verified Profiles", "Secure Platform"]}
        />
        {/* Features Section */}
        <section className="w-full max-w-7xl mx-auto mb-20">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ color: colorTheme.darkBrown }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Revolutionary Features for Modern Love
            </motion.h2>
            <motion.p 
              className="text-xl max-w-3xl mx-auto"
              style={{ color: colorTheme.darkBrown }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Experience matrimony like never before with cutting-edge technology and user-centric design.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advancedFeatures.map((feature, index) => (
              <ModernFeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </section>
        {/* Trust Section */}
        <TrustSection />
        {/* Second CTA Banner */}
        <OptimizedCtaBanner
          src="/matrimony/2.jpg"
          alt="SoulLink Matrimony - Perfect for Professionals"
          title="Made for Busy Professionals"
          subtitle="Smart matchmaking designed for career-focused individuals seeking meaningful relationships"
          ctaText="Join Professional Network"
          ctaLink="/professionals"
          features={["Executive Matching", "Privacy First", "Time Efficient"]}
        />
        {/* Testimonials */}
        <section className="w-full max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <motion.h2 
              className="text-4xl font-bold mb-4"
              style={{ color: colorTheme.darkBrown }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Love Stories That Inspire
            </motion.h2>
            <motion.p 
              className="text-xl"
              style={{ color: colorTheme.darkBrown }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Real couples, verified profiles, authentic happiness
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <VerifiedTestimonial
                key={index}
                testimonial={testimonial}
                isActive={activeTestimonial === index}
                onClick={() => setActiveTestimonial(index)}
              />
            ))}
          </div>
        </section>
        {/* Final CTA Section */}
        <section className="w-full max-w-6xl mx-auto mb-20">
          <motion.div 
            className="relative rounded-3xl p-12 text-center text-white overflow-hidden animate-gradient"
            style={{ background: colorTheme.gradientPrimary }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Find Your Forever?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                Join over 75,000 verified members who've discovered love through our platform. 
                Your perfect match is waiting for you.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div 
                  className="flex items-center space-x-2 backdrop-blur-sm rounded-full px-4 py-2"
                  style={{ background: `${colorTheme.white}40` }}
                >
                  <span>🔒</span>
                  <span className="text-sm">Bank-level Security</span>
                </div>
                <div 
                  className="flex items-center space-x-2 backdrop-blur-sm rounded-full px-4 py-2"
                  style={{ background: `${colorTheme.white}40` }}
                >
                  <span>✅</span>
                  <span className="text-sm">100% Verified</span>
                </div>
                <div 
                  className="flex items-center space-x-2 backdrop-blur-sm rounded-full px-4 py-2"
                  style={{ background: `${colorTheme.white}40` }}
                >
                  <span>🎯</span>
                  <span className="text-sm">94% Success Rate</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                
                <div className="text-center">
                  <p className="text-white/90 text-sm">✨ Free to join • No credit card required</p>
                  <p className="text-white/70 text-xs mt-1">Join 18,500+ success stories today</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Footer Section */}
        <footer 
          className="w-full text-white py-16"
          style={{ background: colorTheme.darkBrown }}
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="col-span-1 md:col-span-2">
                <h3 
                  className="text-3xl font-bold mb-4 bg-gradient-to-r bg-clip-text text-transparent"
                  style={{ backgroundImage: `linear-gradient(135deg, ${colorTheme.orange} 0%, ${colorTheme.lightOrange} 100%)` }}
                >
                  SoulLink Matrimony
                </h3>
                <p className="mb-6 max-w-md" style={{ color: colorTheme.cream }}>
                  Connecting hearts, building futures. The most trusted matrimony platform for meaningful relationships.
                </p>
                <div className="flex space-x-4">
                  {['f', 't', 'in'].map((social, idx) => (
                    <div 
                      key={idx} 
                      className="w-10 h-10 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-300 cursor-pointer"
                      style={{ background: colorTheme.orange }}
                    >
                      <span className="text-white font-bold">{social}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2" style={{ color: colorTheme.cream }}>
                  {[
                    { label: 'About Us', href: '/about' },
                  ].map((link, idx) => (
                    <li key={idx}>
                      <Link 
                        href={link.href} 
                        className="transition-colors hover:text-orange-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Support</h4>
                <ul className="space-y-2" style={{ color: colorTheme.cream }}>
                  {[
                    { label: 'Contact Us', href: '/contact' },
                  ].map((link, idx) => (
                    <li key={idx}>
                      <Link 
                        href={link.href} 
                        className="transition-colors hover:text-orange-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div 
              className="border-t pt-8 text-center"
              style={{ 
                borderColor: colorTheme.lightOrange,
                color: colorTheme.cream
              }}
            >
              <p>© {new Date().getFullYear()} SoulLink Matrimony. All rights reserved. Made with ❤️ for finding love.</p>
            </div>
          </div>
        </footer>
      </div>
      {/* Floating Chat Widget */}
      <AnimatePresence>
        {showChatWidget && (
          <motion.div
            className="fixed bottom-6 right-6 z-50"
            initial={{ opacity: 0, scale: 0, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 100 }}
            >
              <button 
              className="text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse"
              style={{ background: colorTheme.gradientSecondary }}
              onClick={() => setShowChatWidget(false)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}