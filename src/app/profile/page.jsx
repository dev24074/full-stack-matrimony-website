"use client";
import Link from "next/link";
import React, { useRef, useState } from "react";

const user = {
  name: "Johnathan Smith",
  email: "johnathan.smith@example.com",
  phone: "+91 9876543210",
  location: "Chennai, India",
  avatar: "https://ui-avatars.com/api/?name=Johnathan+Smith&background=FF6600&color=fff",
  photos: [
    "https://ui-avatars.com/api/?name=Johnathan+Smith&background=FF6600&color=fff",
    "https://randomuser.me/api/portraits/men/75.jpg",
    "https://randomuser.me/api/portraits/men/76.jpg",
  ],
  isVerified: true,
  bio: "Tech enthusiast, foodie, and passionate about building meaningful connections.",
  membership: "Premium",
  matches: 47,
  compatibilityScore: 92,
  lastActive: "2 hours ago",
  family: "Father: Retired Banker, Mother: Homemaker, 1 younger sister (married)",
  education: "B.Tech, Computer Science, Anna University",
  profession: "Software Engineer at TCS",
  partnerPreferences: "Looking for a caring, ambitious partner with strong family values.",
  achievements: "Hackathon winner, Volunteer at local NGO",
  linkedin: "https://linkedin.com/in/johnathansmith",
};

export default function ProfilePage() {
  const [avatar, setAvatar] = useState(user.avatar);
  const fileInputRef = useRef(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatar(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #FFE0B2 0%, #FFB74D 100%)",
        padding: "48px 0",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <style>{`
        @media (max-width: 900px) {
          .profile-container { flex-direction: column !important; align-items: center !important; gap: 24px !important; }
          .profile-details-sections { grid-template-columns: 1fr !important; }
          .stats-row { flex-direction: column !important; gap: 18px !important; }
        }
        .action-btn:hover, .action-btn:focus { background: #ff8000 !important; color: #fff !important; }
        .profile-photo-thumb { transition: box-shadow 0.2s, border-color 0.2s; }
        .profile-photo-thumb:hover { box-shadow: 0 2px 12px #ff660033; border-color: #ff6600; }
        .stat-card:hover, .stat-card:focus { box-shadow: 0 4px 16px rgba(255,102,0,0.18); transform: translateY(-2px) scale(1.02); }
        .avatar-upload:hover { opacity: 0.85; }
        .edit-btn { background: none; border: none; color: #FF6600; font-size: 18px; margin-left: 8px; cursor: pointer; }
        .edit-btn:focus { outline: 2px solid #FF6600; }
      `}</style>

      {/* Navigation and Actions */}
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" passHref>
          <button
            className="action-btn"
            style={{
              marginBottom: 24,
              padding: "8px 20px",
              background: "#FF6600",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 16,
              transition: "background 0.2s, outline 0.2s",
              boxShadow: "0 2px 8px rgba(255,102,0,0.12)",
            }}
            aria-label="Back to Home"
          >
            ← Home
          </button>
        </Link>
      </div>

      {/* Profile Card */}
      <section
        className="profile-card"
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 32,
          boxShadow: "0 8px 32px rgba(255,102,0,0.13)",
          padding: "40px 48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        aria-label="User Profile"
      >
        {/* Greeting */}
        <div style={{ width: "100%", textAlign: "left", marginBottom: 12 }}>
          <span style={{ color: "#FF6600", fontWeight: 600, fontSize: 18 }}>
            Welcome back, {user.name.split(" ")[0]}!
          </span>
        </div>
        {/* Profile Container */}
        <div
          className="profile-container"
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 36,
            marginBottom: 32,
          }}
        >
          {/* Left: Profile Gallery & Info */}
          <div
            className="profile-info"
            style={{
              minWidth: 260,
              maxWidth: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* Profile Photo Gallery with Upload */}
            <div className="profile-gallery" style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 18 }}>
              <div style={{ position: "relative" }}>
                <img
                  src={avatar}
                  alt={`Avatar of ${user.name}`}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    border: "4px solid #FF6600",
                    background: "#FFF9C4",
                    objectFit: "cover",
                    display: "block",
                    cursor: "pointer",
                  }}
                  width={120}
                  height={120}
                  className="avatar-upload"
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  title="Click to change profile picture"
                  tabIndex={0}
                  aria-label="Change profile picture"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleAvatarChange}
                  aria-label="Upload new profile picture"
                />
                {user.isVerified && (
                  <span
                    title="Verified Profile"
                    style={{
                      position: "absolute",
                      bottom: 8,
                      right: 8,
                      background: "#4caf50",
                      color: "#fff",
                      borderRadius: "50%",
                      padding: "4px 7px",
                      fontSize: 16,
                      fontWeight: 700,
                      border: "2px solid #fff",
                      boxShadow: "0 2px 8px #4caf5040",
                    }}
                  >
                    ✔
                  </span>
                )}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                {user.photos.map((photo, idx) => (
                  <img
                    key={idx}
                    src={photo}
                    alt={`Profile ${idx + 1}`}
                    className="profile-photo-thumb"
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      border: "2px solid #FFD180",
                      objectFit: "cover",
                      background: "#fff9c4",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
              <a
                href={user.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: 10,
                  color: "#1976d2",
                  textDecoration: "underline",
                  fontWeight: 500,
                  fontSize: 15,
                }}
                aria-label="View LinkedIn profile"
              >
                View LinkedIn
              </a>
            </div>
            <h1
              style={{
                margin: "8px 0 2px 0",
                color: "#7B4019",
                fontSize: 26,
                fontWeight: 700,
                lineHeight: 1.15,
              }}
            >
              {user.name}
            </h1>
            <div
              style={{
                color: "#FF6600",
                fontWeight: 600,
                fontSize: 17,
                marginBottom: 2,
              }}
            >
              <span style={{ color: "#FF6600" }}>{user.membership}</span>{" "}
              <span style={{ color: "#D2691E" }}>Member</span>
            </div>
            <div
              style={{
                color: "#444",
                fontSize: 16,
                marginBottom: 10,
              }}
            >
              {user.location}
            </div>
            <div
              style={{
                background: "#FFD180",
                borderRadius: 8,
                padding: "7px 18px",
                color: "#7B4019",
                fontWeight: 600,
                fontSize: 16,
                marginBottom: 10,
                display: "inline-block",
              }}
              title="This score reflects how well your interests match with others."
            >
              Compatibility: {user.compatibilityScore}%
              <span style={{ marginLeft: 6, fontSize: 14, color: "#FF6600" }} title="What is this?">ℹ️</span>
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#888",
              }}
            >
              Last Active: {user.lastActive}
            </div>
          </div>
          {/* Right: Profile Meta & Details */}
          <div style={{ flex: 1 }}>
            <div
              className="profile-meta"
              style={{
                background: "linear-gradient(90deg, #FFF9C4 60%, #FFD180 100%)",
                borderRadius: 18,
                padding: "22px 28px",
                boxShadow: "0 2px 12px rgba(255,183,77,0.08)",
                marginBottom: 18,
              }}
            >
              <h2
                style={{
                  margin: "0 0 14px 0",
                  color: "#FF6600",
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                }}
              >
                Profile Details
                <button className="edit-btn" aria-label="Edit Profile Details">✎</button>
              </h2>
              <div style={{ marginBottom: 10, fontSize: 16 }}>
                <span style={{ color: "#7B4019", fontWeight: 600, marginRight: 6 }}>
                  Email:
                </span>
                <a
                  href={`mailto:${user.email}`}
                  style={{ color: "#1976d2", textDecoration: "underline" }}
                  tabIndex={0}
                  aria-label={`Email: ${user.email}`}
                  title="Click to send an email"
                >
                  {user.email}
                </a>
              </div>
              <div style={{ marginBottom: 10, fontSize: 16 }}>
                <span style={{ color: "#7B4019", fontWeight: 600, marginRight: 6 }}>
                  Phone:
                </span>
                <a
                  href={`tel:${user.phone}`}
                  style={{ color: "#1976d2", textDecoration: "underline" }}
                  tabIndex={0}
                  aria-label={`Phone: ${user.phone}`}
                  title="Click to call"
                >
                  {user.phone}
                </a>
              </div>
              <div style={{ marginBottom: 10, fontSize: 16 }}>
                <span style={{ color: "#7B4019", fontWeight: 600, marginRight: 6 }}>
                  Bio:
                </span>
                <span
                  style={{
                    color: "#444",
                    fontSize: 15,
                    lineHeight: 1.5,
                  }}
                >
                  {user.bio}
                </span>
              </div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>
                <span>
                  Need help?{" "}
                  <a href="/help" style={{ color: "#FF6600", textDecoration: "underline" }}>
                    Visit Help Center
                  </a>
                </span>
              </div>
            </div>

            {/* Profile Details Sections */}
            <div className="profile-details-sections" style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
              marginTop: 10,
            }}>
              <div style={{ background: "#fff9c4", borderRadius: 12, padding: 14 }}>
                <h3 style={{ color: "#FF6600", margin: 0, fontSize: 16 }}>Family Background</h3>
                <div style={{ color: "#7B4019", fontSize: 15, marginTop: 4 }}>{user.family}</div>
              </div>
              <div style={{ background: "#fff9c4", borderRadius: 12, padding: 14 }}>
                <h3 style={{ color: "#FF6600", margin: 0, fontSize: 16 }}>Education & Career</h3>
                <div style={{ color: "#7B4019", fontSize: 15, marginTop: 4 }}>{user.education}</div>
                <div style={{ color: "#7B4019", fontSize: 15 }}>{user.profession}</div>
              </div>
              <div style={{ background: "#fff9c4", borderRadius: 12, padding: 14 }}>
                <h3 style={{ color: "#FF6600", margin: 0, fontSize: 16 }}>Partner Preferences</h3>
                <div style={{ color: "#7B4019", fontSize: 15, marginTop: 4 }}>{user.partnerPreferences}</div>
              </div>
              <div style={{ background: "#fff9c4", borderRadius: 12, padding: 14 }}>
                <h3 style={{ color: "#FF6600", margin: 0, fontSize: 16 }}>Achievements</h3>
                <div style={{ color: "#7B4019", fontSize: 15, marginTop: 4 }}>{user.achievements}</div>
              </div>
            </div>
          </div>
        </div>
        {/* Stats Row */}
        <div className="stats-row" style={{
          display: "flex",
          gap: 32,
          justifyContent: "center",
          width: "100%",
          marginTop: 8,
          flexWrap: "wrap",
        }}>
          <div
            className="stat-card"
            style={{
              background: "#FFF9C4",
              borderRadius: 16,
              padding: "28px 38px",
              minWidth: 140,
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(255,183,77,0.08)",
              outline: "none",
              transition: "box-shadow 0.2s, transform 0.2s",
              cursor: "pointer",
            }}
            tabIndex={0}
            aria-label={`Matches: ${user.matches}`}
            role="region"
            title="Total number of successful matches"
          >
            <div
              style={{
                fontSize: 36,
                color: "#7B4019",
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {user.matches}
            </div>
            <div
              style={{
                color: "#7B4019",
                fontWeight: 500,
                fontSize: 17,
              }}
            >
              Matches
            </div>
          </div>
          <div
            className="stat-card"
            style={{
              background: "#FFD180",
              borderRadius: 16,
              padding: "28px 38px",
              minWidth: 140,
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(255,183,77,0.08)",
              outline: "none",
              transition: "box-shadow 0.2s, transform 0.2s",
              cursor: "pointer",
            }}
            tabIndex={0}
            aria-label={`Compatibility Score: ${user.compatibilityScore} percent`}
            role="region"
            title="How compatible you are with your matches"
          >
            <div
              style={{
                fontSize: 36,
                color: "#FF6600",
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {user.compatibilityScore}%
            </div>
            <div
              style={{
                color: "#D2691E",
                fontWeight: 600,
                fontSize: 17,
              }}
            >
              Compatibility Score
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
