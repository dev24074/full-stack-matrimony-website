"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Folder/NavBardesign";
import Image from "next/image";

export default function ServicesPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [showCompare, setShowCompare] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("jwtToken");
    if (!token) router.push("/login");
  }, [router]);

  const services = [
    {
      id: "matchmaking",
      title: "Premium Matchmaking",
      description: "Our expert matchmakers use advanced algorithms to find your perfect life partner based on compatibility, values, and preferences.",
      icon: "💘",
      category: "premium",
      price: "₹5,999/year",
      features: [
        "AI compatibility matching",
        "Priority profile visibility",
        "Personal matchmaking consultant",
        "Monthly match suggestions",
        "Trust badge included"
      ],
      recommended: true,
      gradient: "from-orange-400 to-red-400"
    },
    {
      id: "profile",
      title: "Profile Enhancement",
      description: "Make your profile stand out with professional photography services and expert profile writing.",
      icon: "💼",
      category: "standard",
      price: "₹1,999",
      features: [
        "Professional photoshoot",
        "Profile optimization",
        "Highlighted in search results",
        "Increased visibility"
      ],
      recommended: false,
      gradient: "from-amber-400 to-orange-400"
    },
    {
      id: "verification",
      title: "Verified Profiles",
      description: "Gain trust with our multi-level verification process that includes ID verification and background checks.",
      icon: "✅",
      category: "security",
      price: "Free",
      features: [
        "ID verification",
        "Background checks",
        "Verified badge",
        "Increased trust factor"
      ],
      recommended: false,
      gradient: "from-green-400 to-emerald-400"
    },
    {
      id: "assistance",
      title: "Personalized Assistance",
      description: "Get dedicated support from our relationship experts throughout your matrimony journey.",
      icon: "👩‍💼",
      category: "premium",
      price: "₹3,999/month",
      features: [
        "Dedicated relationship manager",
        "Profile guidance",
        "Communication assistance",
        "Meeting coordination"
      ],
      recommended: true,
      gradient: "from-purple-400 to-pink-400"
    },
    {
      id: "events",
      title: "Exclusive Events",
      description: "Attend our curated matchmaking events and meet potential partners in a safe, elegant setting.",
      icon: "🎉",
      category: "premium",
      price: "₹2,499/event",
      features: [
        "Premium venues",
        "Curated guest list",
        "Personal introductions",
        "Safety protocols"
      ],
      recommended: false,
      gradient: "from-blue-400 to-indigo-400"
    },
    {
      id: "privacy",
      title: "Enhanced Privacy",
      description: "Control who sees your profile with our advanced privacy features and secure communication tools.",
      icon: "🔒",
      category: "security",
      price: "₹999/month",
      features: [
        "Profile visibility control",
        "Secure messaging",
        "Photo privacy settings",
        "Incognito mode"
      ],
      recommended: false,
      gradient: "from-gray-400 to-slate-400"
    }
  ];

  const testimonials = [
    {
      name: "Priya & Raj",
      text: "The premium service made all the difference. We found each other in just two months!",
      location: "Mumbai",
      service: "Premium Matchmaking"
    },
    {
      name: "Amit & Sneha", 
      text: "We met at one of the exclusive events and connected immediately. The privacy features gave us confidence.",
      location: "Bangalore",
      service: "Exclusive Events"
    },
    {
      name: "Kavya & Arjun",
      text: "The personalized assistance helped us navigate every step of our journey together.",
      location: "Chennai", 
      service: "Personalized Assistance"
    }
  ];

  const filteredServices =
    activeTab === "all"
      ? services
      : services.filter((service) => service.category === activeTab);

  const compareFeatures = [
    "AI compatibility matching",
    "Priority profile visibility", 
    "Personal matchmaking consultant",
    "Professional photoshoot",
    "Profile optimization",
    "ID verification",
    "Background checks",
    "Dedicated relationship manager",
    "Exclusive events",
    "Profile privacy control"
  ];

  if (!isClient) return null;

  return (
    <>
      <style jsx global>{`
        :root {
          --rich-brown: #7B4019;
          --vibrant-orange: #FF7F32;
          --warm-peach: #FFAB7A;
          --cream-beige: #FFF2CC;
        }
      `}</style>

      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full -top-20 -left-20 animate-pulse" 
             style={{background: 'linear-gradient(135deg, #FFAB7A20, #FF7F3220)'}}></div>
        <div className="absolute w-80 h-80 rounded-full -bottom-16 -right-16 animate-pulse" 
             style={{background: 'linear-gradient(135deg, #FFF2CC30, #FFAB7A20)'}}></div>
        <div className="absolute w-64 h-64 rounded-full top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" 
             style={{background: 'linear-gradient(135deg, #FF7F3220, #7B401920)'}}></div>
      </div>

      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-[#FFF2CC] via-[#FFAB7A] to-[#FF7F32]">
        
        {/* Enhanced Hero Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8">
              <h1 className="text-6xl md:text-7xl font-bold leading-tight" style={{color: '#7B4019'}}>
                Premium Services
                <br />
                <span className="relative">
                  For Your Journey
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-1 rounded-full"
                       style={{background: 'linear-gradient(90deg, #FF7F32, #FFAB7A)'}}></div>
                </span>
              </h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed" style={{color: '#7B4019'}}>
                Discover services designed to help you find your perfect life partner with confidence, trust, and personalized care.
              </p>
            </div>
          </div>
        </section>

        {/* Enhanced Service Tabs */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                className={`px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === "all"
                    ? "text-white shadow-lg"
                    : "backdrop-blur-md border text-gray-700 hover:shadow-md"
                }`}
                style={activeTab === "all" ? 
                  {background: 'linear-gradient(135deg, #FF7F32, #7B4019)'} : 
                  {backgroundColor: 'rgba(255, 255, 255, 0.7)', borderColor: 'rgba(123, 64, 25, 0.3)'}
                }
                onClick={() => setActiveTab("all")}
              >
                All Services
              </button>
              <button
                className={`px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === "premium"
                    ? "text-white shadow-lg"
                    : "backdrop-blur-md border text-gray-700 hover:shadow-md"
                }`}
                style={activeTab === "premium" ? 
                  {background: 'linear-gradient(135deg, #FF7F32, #7B4019)'} : 
                  {backgroundColor: 'rgba(255, 255, 255, 0.7)', borderColor: 'rgba(123, 64, 25, 0.3)'}
                }
                onClick={() => setActiveTab("premium")}
              >
                Premium
              </button>
              <button
                className={`px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === "security"
                    ? "text-white shadow-lg"
                    : "backdrop-blur-md border text-gray-700 hover:shadow-md"
                }`}
                style={activeTab === "security" ? 
                  {background: 'linear-gradient(135deg, #FF7F32, #7B4019)'} : 
                  {backgroundColor: 'rgba(255, 255, 255, 0.7)', borderColor: 'rgba(123, 64, 25, 0.3)'}
                }
                onClick={() => setActiveTab("security")}
              >
                Security & Privacy
              </button>
              <button
                className="px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-white shadow-lg"
                style={{background: 'linear-gradient(135deg, #FFAB7A, #FF7F32)'}}
                onClick={() => setShowCompare(true)}
              >
                Compare Plans ⚖️
              </button>
            </div>
          </div>
        </section>

        {/* Enhanced Service Cards Grid */}
    <section className="py-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {filteredServices.map((service) => (
        <div
          key={service.id}
          className="group relative rounded-3xl border shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col"
          style={{
            background: 'rgba(255,255,255,0.92)',
            borderColor: 'rgba(123, 64, 25, 0.12)',
            minHeight: 480, // Ensures all cards are the same height
            display: 'flex'
          }}
        >
          {/* Recommended Badge */}
          {service.recommended && (
            <div className="absolute top-4 right-4 px-3 py-1 text-xs rounded-full shadow-lg text-white font-bold"
                 style={{background: 'linear-gradient(135deg, #FFAB7A, #FF7F32)'}}>
              ⭐ Recommended
            </div>
          )}

          {/* Card Content */}
          <div className="p-8 flex-1 flex flex-col">
            {/* Service Icon (optional, show if you want) */}
            {/* <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} text-white text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
              {service.icon}
            </div> */}

            {/* Service Details */}
            <h3 className="text-2xl font-bold mb-3" style={{color: '#7B4019'}}>
              {service.title}
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">{service.description}</p>

            {/* Price Badge */}
            <div className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-6"
                 style={{backgroundColor: '#FFAB7A', color: '#7B4019'}}>
              {service.price}
            </div>

            {/* Features List */}
            <div className="mb-6 flex-1">
              <h4 className="font-semibold mb-3" style={{color: '#7B4019'}}>Key Features:</h4>
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Button always at the bottom */}
          <div className="p-8 pt-0">
            <button
              className="w-full text-white py-3 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              style={{
                background: 'linear-gradient(90deg, #FF7F32 0%, #7B4019 100%)',
                boxShadow: '0 2px 8px #FF7F3222'
              }}
              onClick={() => alert(`Selected: ${service.title}`)}
            >
              Select Service
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* NEW: Enhanced CTA Section with Image */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="backdrop-blur-lg rounded-3xl border shadow-2xl overflow-hidden"
                 style={{backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
              <div className="grid lg:grid-cols-2 gap-0 items-center">
                {/* Content Side */}
                <div className="p-12 lg:p-16">
                  <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{color: '#7B4019'}}>
                    Ready to Transform Your Love Life?
                  </h2>
                  <p className="text-xl mb-8 leading-relaxed" style={{color: '#7B4019'}}>
                    Join thousands of successful couples who found their perfect match through our premium services. 
                    Our expert team is here to guide you every step of the way.
                  </p>
                  
                  {/* Service Highlights */}
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>Expert Matchmaking Consultants</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>AI-Powered Compatibility Matching</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>100% Verified & Secure Profiles</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>Exclusive Matchmaking Events</span>
                    </div>
                  </div>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      className="text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
                      style={{background: 'linear-gradient(135deg, #FF7F32, #7B4019)'}}
                      onClick={() => router.push("/signup")}
                    >
                      Start Your Journey Today 💕
                    </button>
                    <button
                      className="border-2 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105"
                      style={{borderColor: '#FF7F32', color: '#FF7F32'}}
                      onClick={() => setShowCompare(true)}
                    >
                      Compare Services
                    </button>
                  </div>
                </div>
                
                {/* Image Side */}
                <div className="relative h-96 lg:h-full min-h-[500px]">
                  {!imageError ? (
                    <img 
                      src="/Home/in.png" 
                      alt="Happy couple celebrating their successful match through SoulLink services" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Try alternative paths
                        if (e.target.src.includes('/Home/in.png')) {
                          e.target.src = '/in.png';
                        } else {
                          setImageError(true);
                          e.target.style.display = 'none';
                          e.target.nextElementSibling.style.display = 'flex';
                        }
                      }}
                    />
                  ) : null}
                  
                  {/* Fallback content if image fails to load */}
                  <div className={`w-full h-full ${imageError ? 'flex' : 'hidden'} items-center justify-center`}
                       style={{background: 'linear-gradient(135deg, #FF7F32, #FFAB7A)'}}>
                    <div className="text-center text-white p-8">
                      <div className="text-8xl mb-6">💑</div>
                      <h3 className="text-4xl font-bold mb-4">Success Stories</h3>
                      <p className="text-xl opacity-90 mb-6">Join our community of happy couples</p>
                      <div className="grid grid-cols-1 gap-4 text-lg">
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                          <div className="text-3xl font-bold">50K+</div>
                          <div className="opacity-90">Successful Matches</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                          <div className="text-3xl font-bold">98%</div>
                          <div className="opacity-90">Satisfaction Rate</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Testimonials Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" style={{color: '#7B4019'}}>Success Stories</h2>
              <p className="text-lg" style={{color: '#7B4019'}}>Real couples who found love through our services</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="backdrop-blur-lg p-8 rounded-3xl border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                     style={{backgroundColor: 'rgba(255, 255, 255, 0.8)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
                  <div className="mb-6">
                    <svg className="w-8 h-8 mb-4" fill="currentColor" viewBox="0 0 24 24" style={{color: '#FF7F32'}}>
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                    </svg>
                    <p className="italic leading-relaxed text-lg" style={{color: '#7B4019'}}>"{testimonial.text}"</p>
                  </div>
                  <div className="border-t pt-6" style={{borderColor: 'rgba(123, 64, 25, 0.2)'}}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-lg" style={{color: '#7B4019'}}>{testimonial.name}</p>
                        <p className="text-gray-600">{testimonial.location}</p>
                      </div>
                      <div className="text-right">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center"
                             style={{background: 'linear-gradient(135deg, #FF7F32, #FFAB7A)'}}>
                          <span className="text-white text-xl">💕</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm font-medium mt-2" style={{color: '#FF7F32'}}>{testimonial.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Compare Plans Modal */}
        {showCompare && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="backdrop-blur-lg rounded-3xl shadow-2xl max-w-6xl w-full p-8 relative max-h-[90vh] overflow-y-auto"
                 style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
              <button
                className="absolute top-6 right-6 text-gray-500 hover:text-red-500 text-3xl transition-colors"
                onClick={() => setShowCompare(false)}
              >
                ✕
              </button>
              <h2 className="text-3xl font-bold text-center mb-8" style={{color: '#7B4019'}}>
                Compare All Services
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="p-4 text-left font-bold border-b-2" style={{borderColor: '#FF7F32', color: '#7B4019'}}>Features</th>
                      {services.map((s, idx) => (
                        <th key={idx} className="p-4 text-center font-bold border-b-2" style={{borderColor: '#FF7F32', color: '#7B4019'}}>
                          <div className="space-y-2">
                            <div className="text-2xl">{s.icon}</div>
                            <div className="text-sm">{s.title}</div>
                            <div className="text-xs font-medium px-2 py-1 rounded-full" style={{backgroundColor: '#FFAB7A', color: '#7B4019'}}>
                              {s.price}
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {compareFeatures.map((feature, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium" style={{color: '#7B4019'}}>{feature}</td>
                        {services.map((s, i) => (
                          <td key={i} className="p-4 text-center">
                            {s.features.includes(feature) ? (
                              <span className="text-green-500 text-2xl">✓</span>
                            ) : (
                              <span className="text-gray-300 text-2xl">—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Final CTA */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="rounded-3xl p-12 text-white shadow-2xl"
                   style={{background: 'linear-gradient(135deg, #7B4019, #FF7F32)'}}>
                <h2 className="text-4xl font-bold mb-4">Begin Your Love Story Today</h2>
                <p className="text-xl mb-8 opacity-90">
                  Join thousands of successful couples who found their perfect match through our expert services
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    className="border-2 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
                    style={{borderColor: '#FFF2CC', color: '#FFF2CC'}}
                    onClick={() => router.push("/contact")}
                  >
                    Speak to Expert ✨
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Floating Support Button */}
        <button
          className="fixed bottom-8 right-8 text-white px-6 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center z-50"
          style={{background: 'linear-gradient(135deg, #FF7F32, #7B4019)'}}
          onClick={() => alert("Connecting to support...")}
          aria-label="Chat with Support"
        >
          <span className="text-2xl mr-2">💬</span> 
          <span className="font-semibold">Support</span>
        </button>

      </div>
    </>
  );
}
