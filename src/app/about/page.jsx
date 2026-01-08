'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function About() {
  const [activeTab, setActiveTab] = useState('story');
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Enhanced Color Palette - Matrimony Brand Colors
  const colorTheme = {
    darkBrown: '#7B4019',
    orange: '#FF8700',
    peach: '#FFC07F',
    cream: '#FFF3B0',
    white: '#FFFFFF',
    gradientPrimary: 'linear-gradient(135deg, #7B4019 0%, #FF8700 50%, #FFC07F 100%)',
    gradientSecondary: 'linear-gradient(135deg, #FF8700 0%, #FFC07F 100%)',
    gradientSoft: 'linear-gradient(135deg, #FFF3B0 0%, #FFFFFF 100%)',
    shadow: '0 20px 60px rgba(123, 64, 25, 0.3)',
    glowOrange: '0 0 30px rgba(255, 135, 0, 0.3)'
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { number: '50,000+', label: 'Active Members', icon: '👥', color: colorTheme.orange },
    { number: '12,500+', label: 'Success Stories', icon: '💕', color: colorTheme.peach },
    { number: '98%', label: 'Privacy Protection', icon: '🔒', color: colorTheme.darkBrown },
    { number: '24/7', label: 'Customer Support', icon: '🛟', color: colorTheme.orange }
  ];

  const features = [
    {
      title: 'AI-Powered Matching',
      description: 'Advanced algorithms analyze compatibility based on values, lifestyle, and preferences',
      icon: '🤖',
      color: colorTheme.orange
    },
    {
      title: 'Verified Profiles',
      description: 'Multi-level verification ensures authentic and genuine member profiles',
      icon: '✅',
      color: colorTheme.peach
    },
    {
      title: 'Privacy First',
      description: 'Complete control over profile visibility and communication preferences',
      icon: '🔐',
      color: colorTheme.darkBrown
    },
    {
      title: 'Cultural Respect',
      description: 'Celebrating diverse traditions while fostering meaningful connections',
      icon: '🌍',
      color: colorTheme.orange
    }
  ];

  const testimonials = [
    {
      name: 'Priya & Arjun',
      text: 'SoulLink helped us find each other despite being in different cities. The compatibility matching was spot-on!',
      location: 'Mumbai & Delhi',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Sarah & Michael',
      text: 'The privacy features gave us confidence to share our true selves. Forever grateful for this platform.',
      location: 'Bangalore',
      image: '/api/placeholder/80/80'
    },
    {
      name: 'Anita & Raj',
      text: 'Professional service with genuine matches. The cultural sensitivity made all the difference.',
      location: 'Chennai',
      image: '/api/placeholder/80/80'
    }
  ];

  const milestones = [
    { year: '2020', event: 'SoulLink Founded', description: 'Started with a vision to modernize matrimonial connections', color: colorTheme.darkBrown },
    { year: '2021', event: 'AI Integration', description: 'Launched advanced matching algorithms', color: colorTheme.orange },
    { year: '2023', event: '25,000 Members', description: 'Reached significant user milestone', color: colorTheme.peach },
    { year: '2024', event: 'Global Expansion', description: 'Extended services to international communities', color: colorTheme.orange }
  ];

  return (
    <main 
      className="min-h-screen relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.peach}40 20%, ${colorTheme.white} 100%)` }}
    >
      {/* Hero Section */}
<div className="relative overflow-hidden">
  <div className="absolute inset-0 opacity-10"
    style={{ background: `radial-gradient(circle at 25% 25%, ${colorTheme.orange} 0%, transparent 50%), radial-gradient(circle at 75% 75%, ${colorTheme.peach} 0%, transparent 50%)` }}
  ></div>
  <div className={`relative px-4 py-20 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
    <h1 
      className="text-5xl md:text-6xl font-bold mb-6"
      style={{ 
        background: colorTheme.gradientPrimary,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}
    >
      About SoulLink Matrimony
    </h1>
    {/* CTA Image Centered Below Headline */}
<div className="flex justify-center mb-8">
  <Image
    src="/about/ab2.png"
    alt="SoulLink CTA"
    width={340}
    height={220}
    className="rounded-2xl shadow-2xl border-4 border-orange-300 transition-transform duration-300"
    priority
  />
</div>



    <p className="text-xl max-w-3xl mx-auto mb-8 leading-relaxed" style={{ color: colorTheme.darkBrown }}>
      A modern matrimonial platform designed to connect individuals based on values, lifestyle, and preferences. 
      We prioritize privacy, cultural respect, and genuine matches to help you find your perfect life partner.
    </p>
    <div className="flex justify-center space-x-6 text-sm">
      <div className="flex items-center space-x-2">
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colorTheme.orange }}></span>
        <span style={{ color: colorTheme.darkBrown }}>Trusted by Thousands</span>
      </div>
      <div className="flex items-center space-x-2">
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colorTheme.peach }}></span>
        <span style={{ color: colorTheme.darkBrown }}>Est. 2025</span>
      </div>
    </div>
  </div>
</div>


      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{ background: `${colorTheme.white}80`, border: `2px solid ${colorTheme.peach}40` }}
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold mb-2" style={{ color: stat.color }}>{stat.number}</div>
              <div className="font-medium" style={{ color: colorTheme.darkBrown }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-center mb-8">
          <div 
            className="backdrop-blur-sm p-2 rounded-2xl shadow-lg border border-white/20"
            style={{ background: `${colorTheme.white}80` }}
          >
            {[
              { id: 'story', label: 'Our Story', icon: '📖' },
              { id: 'features', label: 'Features', icon: '⭐' },
              { id: 'journey', label: 'Our Journey', icon: '🚀' },
              { id: 'testimonials', label: 'Success Stories', icon: '💝' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 mx-1 rounded-xl font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-white shadow-lg'
                    : 'hover:bg-opacity-50'
                }`}
                style={{
                  background: activeTab === tab.id 
                    ? colorTheme.gradientPrimary 
                    : 'transparent',
                  color: activeTab === tab.id ? colorTheme.white : colorTheme.darkBrown
                }}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {/* Our Story Tab */}
          {activeTab === 'story' && (
            <div 
              className="backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 animate-fadeIn"
              style={{ background: `${colorTheme.white}80` }}
            >
              <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: colorTheme.darkBrown }}>Our Story</h2>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="mb-4 leading-relaxed" style={{ color: colorTheme.darkBrown }}>
                    SoulLink Matrimony was born from a simple belief: that finding your life partner should be based on deeper compatibility rather than superficial matches. Founded in 2020, we recognized the need for a matrimonial platform that respects cultural values while embracing modern technology.
                  </p>
                  <p className="mb-4 leading-relaxed" style={{ color: colorTheme.darkBrown }}>
                    Our founders, having experienced the challenges of traditional matchmaking, envisioned a platform where individuals could find genuine connections based on shared values, lifestyle preferences, and life goals. Today, we're proud to have facilitated thousands of meaningful relationships.
                  </p>
                  <p className="leading-relaxed" style={{ color: colorTheme.darkBrown }}>
                    With a focus on privacy, security, and cultural sensitivity, SoulLink continues to evolve as a trusted platform for modern matrimonial connections. We believe that every love story deserves the perfect beginning.
                  </p>
                </div>
                <div 
                  className="p-6 rounded-xl"
                  style={{ background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.peach}40 100%)` }}
                >
                  <h3 className="text-xl font-semibold mb-4" style={{ color: colorTheme.darkBrown }}>Our Mission</h3>
                  <p className="mb-4" style={{ color: colorTheme.darkBrown }}>
                    To create meaningful, lasting relationships by connecting individuals who share similar values, aspirations, and life philosophies.
                  </p>
                  <h3 className="text-xl font-semibold mb-4" style={{ color: colorTheme.darkBrown }}>Our Vision</h3>
                  <p style={{ color: colorTheme.darkBrown }}>
                    To be the world's most trusted matrimonial platform, where technology meets tradition to create perfect matches.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Features Tab with CTA Image */}
          {activeTab === 'features' && (
            <div className="animate-fadeIn">
              <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: colorTheme.darkBrown }}>Why Choose SoulLink?</h2>
              {/* CTA Image */}
              <div className="flex justify-center mb-10">
                <div
                  className="rounded-3xl shadow-xl overflow-hidden"
                  style={{
                    width: '300px',
                    height: '200px',
                    border: `4px solid ${colorTheme.peach}`,
                    boxShadow: colorTheme.shadow
                  }}
                >
                  <Image
                    src="/about/ab1.png"
                    alt="SoulLink Features"
                    width={240}
                    height={180}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    style={{ background: `${colorTheme.white}80` }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="text-4xl">{feature.icon}</div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2" style={{ color: colorTheme.darkBrown }}>{feature.title}</h3>
                        <p style={{ color: colorTheme.darkBrown }}>{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Journey Tab */}
          {activeTab === 'journey' && (
            <div 
              className="backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 animate-fadeIn"
              style={{ background: `${colorTheme.white}80` }}
            >
              <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: colorTheme.darkBrown }}>Our Journey</h2>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-6">
                    <div 
                      className="flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
                      style={{ background: milestone.color }}
                    >
                      {milestone.year}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-semibold mb-2" style={{ color: colorTheme.darkBrown }}>{milestone.event}</h3>
                      <p style={{ color: colorTheme.darkBrown }}>{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testimonials Tab */}
          {activeTab === 'testimonials' && (
            <div className="animate-fadeIn">
              <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: colorTheme.darkBrown }}>Success Stories</h2>
              <div 
                className="backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 mb-8"
                style={{ background: `${colorTheme.white}80` }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">💕</div>
                  <blockquote className="text-xl italic mb-4" style={{ color: colorTheme.darkBrown }}>
                    "{testimonials[currentTestimonial].text}"
                  </blockquote>
                  <cite className="font-semibold" style={{ color: colorTheme.orange }}>
                    - {testimonials[currentTestimonial].name}
                  </cite>
                  <p className="text-sm mt-1" style={{ color: colorTheme.darkBrown }}>{testimonials[currentTestimonial].location}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center border border-white/20" style={{ background: `${colorTheme.white}80` }}>
                  <div className="text-3xl font-bold mb-2" style={{ color: colorTheme.orange }}>2M+</div>
                  <p style={{ color: colorTheme.darkBrown }}>Successful Connections</p>
                  <p className="text-xs mt-1" style={{ color: colorTheme.darkBrown }}>Over 2 million unions initiated online</p>
                </div>
                <div className="backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center border border-white/20" style={{ background: `${colorTheme.white}80` }}>
                  <div className="text-3xl font-bold mb-2" style={{ color: colorTheme.peach }}>95%</div>
                  <p style={{ color: colorTheme.darkBrown }}>User Satisfaction</p>
                  <p className="text-xs mt-1" style={{ color: colorTheme.darkBrown }}>Based on user feedback and surveys</p>
                </div>
                <div className="backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center border border-white/20" style={{ background: `${colorTheme.white}80` }}>
                  <div className="text-3xl font-bold mb-2" style={{ color: colorTheme.darkBrown }}>26M+</div>
                  <p style={{ color: colorTheme.darkBrown }}>Total Users</p>
                  <p className="text-xs mt-1" style={{ color: colorTheme.darkBrown }}>Growing community since 2006</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Link 
                  href="/success-stories"
                  className="inline-block text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  style={{ background: colorTheme.gradientPrimary }}
                >
                  View All Success Stories
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trust Section */}
      <div className="backdrop-blur-sm py-16 mt-16" style={{ background: `${colorTheme.white}50` }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: colorTheme.darkBrown }}>Why Families Trust SoulLink</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${colorTheme.orange}20` }}>
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.darkBrown }}>Verified Profiles</h3>
              <p className="text-sm" style={{ color: colorTheme.darkBrown }}>3-level profile verification process ensures authenticity</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${colorTheme.peach}20` }}>
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.darkBrown }}>Privacy Control</h3>
              <p className="text-sm" style={{ color: colorTheme.darkBrown }}>Complete control over who can view your profile and contact you</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${colorTheme.orange}20` }}>
                <span className="text-2xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.darkBrown }}>Family Values</h3>
              <p className="text-sm" style={{ color: colorTheme.darkBrown }}>Respecting traditional values while embracing modern preferences</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${colorTheme.peach}20` }}>
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.darkBrown }}>Serious Intent</h3>
              <p className="text-sm" style={{ color: colorTheme.darkBrown }}>Members focused on long-term committed relationships</p>
            </div>
          </div>
        </div>
      </div>

      {/* Know More Section with CTA Image (background) */}
      <div className="py-16 backdrop-blur-md relative overflow-hidden" style={{ background: `${colorTheme.white}70` }}>
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 opacity-20 hidden xl:block">
            <Image
              src="/about/ab1.png"
              alt="About SoulLink Background"
              width={300}
              height={400}
              className="object-cover"
            />
          </div>
          <h2 className="text-4xl font-bold mb-4" style={{ color: colorTheme.darkBrown }}>Know More About Us</h2>
          <p className="text-lg mb-6" style={{ color: colorTheme.darkBrown }}>
            Learn more about our story, features, journey and success stories by visiting the full photography & history of our journey.
          </p>
          <a
            href="https://infodazz.org/photography"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            style={{ background: colorTheme.gradientPrimary }}
          >
            Explore Our Full Journey
          </a>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6" style={{ color: colorTheme.darkBrown }}>Ready to Find Your Perfect Match?</h2>
          <p className="text-xl mb-8" style={{ color: colorTheme.darkBrown }}>
            Join thousands of individuals who have found their life partners through SoulLink Matrimony.
          </p>
          <div className="space-x-4">
            <Link 
              href="/contact" 
              className="inline-block border-2 px-8 py-4 rounded-xl font-semibold hover:bg-opacity-10 transition-all duration-300"
              style={{ color: colorTheme.darkBrown, borderColor: colorTheme.orange, backgroundColor: 'transparent' }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </main>
  );
}
