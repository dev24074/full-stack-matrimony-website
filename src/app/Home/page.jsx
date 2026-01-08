"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [registerNumber, setRegisterNumber] = useState("");
  const [gender, setGender] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login state on mount
  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    setIsLoggedIn(!!token);
    if (!token) {
      router.push("/landing");
    }
  }, [router]);

  useEffect(() => {
    const fetchRegisterNumber = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        if (!token) return;

        const decodedToken = jwtDecode(token);
        const storedId = decodedToken?.userId;
        if (!storedId) return;

        const response = await fetch(`/api/auth/registerapi/?id=${storedId}`);
        const data = await response.json();

        if (response.ok && data?.Rigsternumber) {
          setRegisterNumber(data.Rigsternumber);
          setGender(data.Gender);
        }
      } catch (error) {
        console.error("Error fetching register number:", error);
      }
    };

    if (isLoggedIn) {
      fetchRegisterNumber();
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setIsLoggedIn(false);
    setRegisterNumber("");
    setGender("");
    router.push("/landing");
  };

  const sections = [
    { 
      name: "Matches", 
      path: "/Matches", 
      icon: "💘", 
      description: "Discover compatible profiles",
      bgColor: "bg-gradient-to-br from-orange-400 to-orange-500"
    },
    { 
      name: "Mailbox", 
      path: "/Mailbox", 
      icon: "📬", 
      description: "Messages & interests",
      bgColor: "bg-gradient-to-br from-yellow-400 to-orange-400"
    },
    { 
      name: "Messages", 
      path: "/Messages", 
      icon: "💬", 
      description: "Chat with connections",
      bgColor: "bg-gradient-to-br from-orange-500 to-red-400"
    },
    { 
      name: "Search", 
      path: "/Search", 
      icon: "🔍", 
      description: "Find by preferences",
      bgColor: "bg-gradient-to-br from-amber-400 to-orange-400"
    },
    { 
      name: "Services", 
      path: "/Services", 
      icon: "🛠️", 
      description: "Premium features",
      bgColor: "bg-gradient-to-br from-orange-400 to-amber-500"
    },
    { 
      name: "Notification", 
      path: "/Notification", 
      icon: "🔔", 
      description: "Stay updated",
      bgColor: "bg-gradient-to-br from-amber-500 to-yellow-400"
    },
  ];

  const successStories = [
    {
      quote: "We found each other through this amazing platform and couldn't be happier! The matching algorithm was spot-on.",
      couple: "Priya & Arjun",
      location: "Mumbai",
      duration: "Found love in 3 months"
    },
    {
      quote: "The privacy features gave us confidence to connect genuinely. Now we're planning our dream wedding!",
      couple: "Sarah & Michael", 
      location: "Bangalore",
      duration: "Connected 6 months ago"
    },
    {
      quote: "Professional service with genuine matches. We appreciated the verification process and quality of profiles.",
      couple: "Anita & Raj",
      location: "Chennai", 
      duration: "Married last year"
    }
  ];

  const stats = [
    { number: "50K+", label: "Active Members", icon: "👥" },
    { number: "12K+", label: "Success Stories", icon: "💝" },
    { number: "98%", label: "Verified Profiles", icon: "✅" },
    { number: "24/7", label: "Support Available", icon: "🛟" }
  ];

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

      {/* Navigation Bar */}
      <nav className="relative backdrop-blur-lg border-b shadow-lg w-full"
           style={{backgroundColor: 'rgba(255, 242, 204, 0.8)', borderColor: 'rgba(123, 64, 25, 0.1)'}}>
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <span className="text-3xl font-bold" style={{color: '#7B4019'}}>
            💕 SoulLink Matrimony
          </span>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/about" className="font-medium transition-colors duration-200 hover:opacity-80" style={{color: '#7B4019'}}>About</Link>
            <Link href="/contact" className="font-medium transition-colors duration-200 hover:opacity-80" style={{color: '#7B4019'}}>Contact</Link>
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                {registerNumber && (
                  <div className="px-3 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#FFAB7A', color: '#7B4019'}}>{registerNumber}</div>
                )}
                <button
                  onClick={handleLogout}
                  className="text-white px-6 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
                  style={{background: 'linear-gradient(135deg, #FF7F32, #7B4019)'}}
                >Logout</button>
              </div>
            ) : (
              <Link href="/login" className="text-white px-6 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
                    style={{background: 'linear-gradient(135deg, #FF7F32, #7B4019)'}}>Login</Link>
            )}
          </div>
        </div>
      </nav>

      <main className="bg-gradient-to-br from-[#FFF2CC] via-[#FFAB7A] to-[#FF7F32] min-h-screen">
        
        {/* User Welcome Section */}
        {registerNumber && (
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl max-w-4xl mx-auto p-6 backdrop-blur-lg border shadow-lg text-center"
                   style={{backgroundColor: 'rgba(255, 255, 255, 0.6)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
                <h3 className="text-2xl font-bold mb-2" style={{color: '#7B4019'}}>Welcome Back! ✨</h3>
                <div className="flex justify-center items-center space-x-6 text-gray-700">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="font-medium">ID: {registerNumber}</span>
                  </div>
                  {gender && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">Profile:</span>
                      <span className="font-medium">{gender}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Hero Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-12">
              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight" style={{color: '#7B4019'}}>
                Find Your<br />
                <span className="relative">
                  Perfect Match
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-1 rounded-full"
                       style={{background: 'linear-gradient(90deg, #FF7F32, #FFAB7A)'}}></div>
                </span>
              </h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed" style={{color: '#7B4019'}}>
                Where meaningful connections bloom into beautiful relationships. Join thousands who found their soulmate through our trusted platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/Search"
                  className="group relative overflow-hidden text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl transition-all duration-300 hover:scale-105"
                  style={{background: 'linear-gradient(135deg, #FF7F32, #7B4019)'}}>
                  <span className="relative z-10">Start Your Search 💕</span>
                </Link>
                <Link href="/Matches"
                  className="group backdrop-blur-md border px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105"
                  style={{backgroundColor: 'rgba(255, 255, 255, 0.7)', borderColor: 'rgba(123, 64, 25, 0.4)', color: '#7B4019'}}>
                  View Matches ✨
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section with GUARANTEED Image Display */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="backdrop-blur-lg rounded-3xl border shadow-2xl overflow-hidden"
                 style={{backgroundColor: 'rgba(255, 255, 255, 0.8)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
              <div className="grid lg:grid-cols-2 gap-0 items-center">
                {/* Content Side */}
                <div className="p-12 lg:p-16">
                  <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{color: '#7B4019'}}>
                    Your Perfect Match is Just One Click Away!
                  </h2>
                  <p className="text-xl mb-8 leading-relaxed" style={{color: '#7B4019'}}>
                    Join over 50,000 verified members who trust SoulLink to find meaningful relationships. Our advanced matching algorithm connects you with compatible profiles based on your preferences, values, and lifestyle.
                  </p>
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>100% Verified Profiles</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>Advanced Privacy Controls</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FF7F32'}}>
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span style={{color: '#7B4019'}}>24/7 Customer Support</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/register" 
                      className="text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg text-center"
                      style={{background: 'linear-gradient(135deg, #FF7F32, #7B4019)'}}>
                      Start Free Today 🚀
                    </Link>
                    <Link href="/Search"
                      className="border-2 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 text-center"
                      style={{borderColor: '#FF7F32', color: '#FF7F32'}}>
                      Browse Profiles
                    </Link>
                  </div>
                </div>
                
                {/* Image Side - Multiple Fallback Approaches */}
                <div className="relative h-96 lg:h-full min-h-[400px]">
                  {/* Option 1: Try multiple image paths */}
                  <img 
                    src="/Home/in.png" 
                    alt="Happy couple found through SoulLink Matrimony" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Try alternative paths
                      if (e.target.src.includes('/Home/in.png')) {
                        e.target.src = '/in.png';
                      } else if (e.target.src.includes('/in.png')) {
                        e.target.src = 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                      } else {
                        // Show fallback content
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }
                    }}
                  />
                  
                  {/* Fallback content - Beautiful gradient with couples theme */}
                  <div className="w-full h-full hidden items-center justify-center"
                       style={{background: 'linear-gradient(135deg, #FF7F32, #FFAB7A)'}}>
                    <div className="text-center text-white p-8">
                      <div className="text-8xl mb-6">💑</div>
                      <h3 className="text-4xl font-bold mb-4">Find Your Perfect Match</h3>
                      <p className="text-xl opacity-90 mb-6">Connect with compatible profiles today</p>
                      <div className="grid grid-cols-2 gap-4 text-lg">
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                          <div className="text-3xl font-bold">50K+</div>
                          <div className="opacity-90">Active Members</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                          <div className="text-3xl font-bold">12K+</div>
                          <div className="opacity-90">Success Stories</div>
                        </div>
                      </div>
                      <div className="mt-6 text-6xl">💕 ✨ 💍</div>
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" style={{color: '#7B4019'}}>Explore Our Features</h2>
              <p className="text-lg max-w-2xl mx-auto" style={{color: '#7B4019'}}>
                Discover all the tools and features designed to help you find your perfect life partner
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section, index) => (
                <Link
                  href={section.path}
                  key={index}
                  className={`group rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition-all duration-500 ${section.bgColor} text-white flex flex-col items-center text-center`}
                >
                  <span className="text-4xl mb-4">{section.icon}</span>
                  <h3 className="text-2xl font-semibold mb-2">{section.name}</h3>
                  <p className="text-sm font-medium opacity-90">{section.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" style={{color: '#7B4019'}}>Love Stories That Inspire</h2>
              <p className="text-lg" style={{color: '#7B4019'}}>Real couples, real happiness, real success stories</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {successStories.map((story, index) => (
                <div key={index} className="group">
                  <div className="backdrop-blur-lg p-8 rounded-3xl border shadow-lg hover:shadow-2xl transition-all duration-500 h-full hover:-translate-y-2"
                       style={{backgroundColor: 'rgba(255, 255, 255, 0.7)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
                    <div className="mb-6">
                      <svg className="w-8 h-8 mb-4" fill="currentColor" viewBox="0 0 24 24" style={{color: '#FF7F32'}}>
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                      </svg>
                      <p className="italic leading-relaxed text-lg" style={{color: '#7B4019'}}>"{story.quote}"</p>
                    </div>
                    <div className="border-t pt-6" style={{borderColor: 'rgba(123, 64, 25, 0.2)'}}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-lg" style={{color: '#7B4019'}}>{story.couple}</p>
                          <p className="text-gray-600">{story.location}</p>
                        </div>
                        <div className="text-right">
                          <div className="w-12 h-12 rounded-full flex items-center justify-center"
                               style={{background: 'linear-gradient(135deg, #FF7F32, #FFAB7A)'}}>
                            <span className="text-white text-xl">💕</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm font-medium mt-2" style={{color: '#FF7F32'}}>{story.duration}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="backdrop-blur-lg rounded-3xl p-12 border shadow-2xl"
                 style={{backgroundColor: 'rgba(255, 255, 255, 0.6)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4" style={{color: '#7B4019'}}>Why Choose SoulLink?</h2>
                <p className="text-lg" style={{color: '#7B4019'}}>Trusted by thousands for meaningful connections</p>
              </div>
              <div className="grid gap-8 grid-cols-2 md:grid-cols-4 text-center">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-white text-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                         style={{background: 'linear-gradient(135deg, #FF7F32, #FFAB7A)'}}>
                      {stat.icon}
                    </div>
                    <div className="text-4xl font-bold mb-2" style={{color: '#7B4019'}}>{stat.number}</div>
                    <p className="font-medium" style={{color: '#7B4019'}}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="rounded-3xl p-12 text-white shadow-2xl"
                   style={{background: 'linear-gradient(135deg, #7B4019, #FF7F32)'}}>
                <h2 className="text-4xl font-bold mb-4">Ready to Find Your Soulmate?</h2>
                <p className="text-xl mb-8 opacity-90">
                  Join thousands of happy couples who found love through our platform
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/Search"
                    className="px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105"
                    style={{backgroundColor: '#FFF2CC', color: '#7B4019'}}>
                    Start Your Journey 💍
                  </Link>
                  <Link href="/Matches"
                    className="border-2 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white transition-all duration-300"
                    style={{borderColor: '#FFF2CC', color: '#FFF2CC'}}>
                    Browse Profiles ✨
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 border-t" style={{borderColor: 'rgba(123, 64, 25, 0.2)'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="backdrop-blur-md rounded-2xl p-8 border"
                   style={{backgroundColor: 'rgba(255, 242, 204, 0.4)', borderColor: 'rgba(123, 64, 25, 0.2)'}}>
                <p className="text-lg mb-4" style={{color: '#7B4019'}}>
                  © {new Date().getFullYear()} SoulLink Matrimony. Connecting hearts, creating families.
                </p>
                <div className="flex justify-center space-x-6 text-sm text-gray-600">
                  <Link href="/privacy" className="transition-colors" style={{color: '#7B4019'}}>Privacy Policy</Link>
                  <Link href="/terms" className="transition-colors" style={{color: '#7B4019'}}>Terms of Service</Link>
                  <Link href="/contact" className="transition-colors" style={{color: '#7B4019'}}>Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
        </footer>

      </main>
    </>
  );
}
