'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ContactPage() {
  // Color palette from your image
  const colorTheme = {
    brown: '#7B4019',
    orange: '#FF7D29',
    peach: '#FFC07F',
    cream: '#FFF3B0',
    white: '#FFFFFF',
  };

  const [form, setForm] = useState({
    name: '',
    partnerName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    planningStage: '',
    preferredContact: 'email'
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Updated handleSubmit to call the API and send real emails
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          partnerName: form.partnerName,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
          planningStage: form.planningStage,
          preferredContact: form.preferredContact
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: '💕 Thank you! Your message has been sent successfully. You will receive a confirmation email shortly, and our matrimony specialists will contact you within 24 hours.'
        });
        setForm({
          name: '', partnerName: '', email: '', phone: '',
          subject: '', message: '', planningStage: '', preferredContact: 'email'
        });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Something went wrong. Please try again later.'
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please check your internet connection and try again.'
      });
    }
    setLoading(false);
  };

  return (
    <main
      className="min-h-screen"
      style={{
        background: `linear-gradient(135deg, ${colorTheme.cream} 0%, ${colorTheme.peach} 35%, ${colorTheme.orange} 100%)`,
        fontFamily: 'Inter, sans-serif'
      }}
    >
      {/* Hero Section with CTA Image */}
      <section className="relative py-16 px-4 md:px-0 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex-1 text-center md:text-left">
            <h1
              className="text-5xl md:text-6xl font-extrabold mb-4"
              style={{
                color: colorTheme.brown,
                letterSpacing: '0.5px'
              }}
            >
              💌 Let's Connect
            </h1>
            <p
              className="text-lg md:text-xl mb-6"
              style={{
                color: colorTheme.brown,
                fontWeight: 500,
                maxWidth: 600,
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Whether you're planning your big day or just starting your search, our team is here to help you find your perfect match and make your marriage journey memorable.
            </p>
            <div className="flex justify-center md:justify-start gap-6 text-sm mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF7D29] inline-block animate-pulse"></span>
                <span style={{ color: colorTheme.brown }}>24/7 Matrimony Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFC07F] inline-block animate-pulse"></span>
                <span style={{ color: colorTheme.brown }}>Verified & Trusted</span>
              </div>
            </div>
          </div>
          {/* CTA Image */}
          <div className="mt-10 md:mt-0 md:ml-10 flex-shrink-0 flex justify-center md:justify-end">
            <div
              className="rounded-3xl shadow-xl overflow-hidden"
              style={{
                width: 320,
                height: 340,
                border: `8px solid ${colorTheme.peach}`,
                boxShadow: '0 8px 32px rgba(123,64,25,0.13)'
              }}
            >
              <Image
                src="/contact/co1.png"
                alt="Contact our matrimony team"
                width={320}
                height={340}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            {status.message && (
              <div className={`mb-6 px-6 py-4 rounded-xl border-l-4 ${
                status.type === 'success' 
                  ? 'bg-green-50 text-green-700 border-green-400' 
                  : 'bg-red-50 text-red-700 border-red-400'
              } animate-fadeIn`}>
                {status.message}
              </div>
            )}

            <div
              className="p-8 rounded-2xl shadow-xl border"
              style={{
                background: colorTheme.white,
                borderColor: colorTheme.peach
              }}
            >
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2" style={{ color: colorTheme.brown }}>Send us a Message</h2>
                <p style={{ color: colorTheme.orange }}>We respond to every inquiry with care and confidentiality.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                      style={{ borderColor: colorTheme.peach }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Partner's Name (Optional)</label>
                    <input
                      type="text"
                      name="partnerName"
                      placeholder="If applicable"
                      value={form.partnerName}
                      onChange={handleChange}
                      className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                      style={{ borderColor: colorTheme.peach }}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your.email@example.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                      style={{ borderColor: colorTheme.peach }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 123-4567"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                      style={{ borderColor: colorTheme.peach }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Where are you in your journey? *</label>
                  <select
                    name="planningStage"
                    required
                    value={form.planningStage}
                    onChange={handleChange}
                    className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                    style={{ borderColor: colorTheme.peach }}
                  >
                    <option value="">Select your stage</option>
                    <option value="just-starting">Just getting started</option>
                    <option value="researching">Researching options</option>
                    <option value="ready-to-connect">Ready to connect with matches</option>
                    <option value="need-guidance">Need expert guidance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What can we help you with?"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                    style={{ borderColor: colorTheme.peach }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Message *</label>
                  <textarea
                    name="message"
                    placeholder="Tell us more about what you're looking for..."
                    rows="4"
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border-2 px-4 py-3 rounded-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition-all duration-200 resize-none"
                    style={{ borderColor: colorTheme.peach }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: colorTheme.brown }}>Preferred Contact Method</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={form.preferredContact === 'email'}
                        onChange={handleChange}
                        className="mr-2"
                        style={{ accentColor: colorTheme.orange }}
                      />
                      Email
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={form.preferredContact === 'phone'}
                        onChange={handleChange}
                        className="mr-2"
                        style={{ accentColor: colorTheme.orange }}
                      />
                      Phone
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: `linear-gradient(90deg, ${colorTheme.orange}, ${colorTheme.peach})`,
                    color: colorTheme.white,
                    fontSize: '1.2rem',
                    letterSpacing: '0.02em'
                  }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Message...
                    </span>
                  ) : (
                    '💕 Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white/90 p-6 rounded-2xl shadow-xl border" style={{ borderColor: colorTheme.peach }}>
              <h3 className="text-xl font-semibold mb-4" style={{ color: colorTheme.brown }}>Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl" style={{ color: colorTheme.orange }}>📞</span>
                  <span className="text-gray-700">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl" style={{ color: colorTheme.orange }}>✉️</span>
                  <span className="text-gray-700">hello@matrimonyapp.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl" style={{ color: colorTheme.orange }}>💬</span>
                  <span className="text-gray-700">Live Chat: 24/7</span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-white/90 p-6 rounded-2xl shadow-xl border" style={{ borderColor: colorTheme.peach }}>
              <h3 className="text-xl font-semibold mb-4" style={{ color: colorTheme.brown }}>Why Choose Us?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-green-500">✓</span>
                  <span className="text-gray-700">Verified Profiles Only</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-green-500">✓</span>
                  <span className="text-gray-700">100% Privacy Protected</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-green-500">✓</span>
                  <span className="text-gray-700">Expert Matchmaking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-green-500">✓</span>
                  <span className="text-gray-700">24/7 Customer Support</span>
                </div>
              </div>
            </div>

            {/* CTA Image */}
            <div className="rounded-2xl shadow-xl overflow-hidden border" style={{ borderColor: colorTheme.orange }}>
              <Image
                src="/contact/co1.png"
                alt="Celebrate your marriage journey"
                width={400}
                height={240}
                className="object-cover w-full h-full"
                priority
              />
              <div className="px-6 py-4 bg-white/80">
                <h4 className="text-lg font-bold mb-2" style={{ color: colorTheme.brown }}>
                  Begin Your Beautiful Journey
                </h4>
                <p className="text-sm" style={{ color: colorTheme.orange }}>
                  Every great marriage starts with a single step. Reach out to us and let's create your success story!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white/70 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: colorTheme.brown }}>Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.orange }}>How quickly will I hear back?</h3>
              <p className="text-gray-700 text-sm">Our team responds to all inquiries within 24 hours, often much sooner.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.orange }}>Is my information secure?</h3>
              <p className="text-gray-700 text-sm">Yes, we use industry-standard encryption and never share your personal details.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.orange }}>What services do you offer?</h3>
              <p className="text-gray-700 text-sm">From profile creation to personalized matchmaking and relationship guidance.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2" style={{ color: colorTheme.orange }}>Do you offer consultation calls?</h3>
              <p className="text-gray-700 text-sm">Yes, we provide free 15-minute consultations to understand your needs better.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </main>
  );
}
