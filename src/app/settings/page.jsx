"use client";
import Link from "next/link";
import React, { useState, useRef } from "react";

// SVG icons as before
const icons = {
  preferences: (
    <span aria-hidden="true" style={{ marginRight: 10 }}>
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="#FFAB5F" />
        <path d="M12 7v5l4 2" stroke="#7B4019" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  ),
  profile: (
    <span aria-hidden="true" style={{ marginRight: 10 }}>
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4" fill="#FFAB5F" />
        <rect x="5" y="15" width="14" height="6" rx="3" fill="#FFAB5F" />
      </svg>
    </span>
  ),
  security: (
    <span aria-hidden="true" style={{ marginRight: 10 }}>
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <rect x="6" y="12" width="12" height="8" rx="4" fill="#FFAB5F" />
        <rect x="10" y="9" width="4" height="6" rx="2" fill="#7B4019" />
      </svg>
    </span>
  ),
  danger: (
    <span aria-hidden="true" style={{ marginRight: 10 }}>
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="#ff4d4f" />
        <rect x="11" y="7" width="2" height="7" rx="1" fill="#fff" />
        <rect x="11" y="16" width="2" height="2" rx="1" fill="#fff" />
      </svg>
    </span>
  ),
};

export default function SettingsPage() {
  const colors = {
    primary: "#7B4019",
    secondary: "#FF7F32",
    accent: "#FFAB5F",
    lightAccent: "#FFE191",
    white: "#FFFFFF",
    danger: "#ff4d4f",
    bg: "#FFF9F3",
    dark: "#2d1b0d",
  };

  const [userInfo, setUserInfo] = useState({
    name: "John Doe",
    email: "john@example.com",
    gender: "male",
    dob: "1995-06-15",
    bio: "Excited to meet my soulmate here!",
    language: "English",
    avatar: "https://ui-avatars.com/api/?name=John+Doe&background=FF6600&color=fff",
  });
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState(colors.secondary);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef(null);

  // Handlers
  const handleInputChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setUserInfo({ ...userInfo, avatar: ev.target.result });
      reader.readAsDataURL(file);
    }
  };
  const handleThemeColorChange = (e) => setThemeColor(e.target.value);
  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("✅ Profile updated successfully!");
    setTimeout(() => setMessage(""), 3500);
  };
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      setMessage("❌ New passwords do not match!");
      return;
    }
    setMessage("🔐 Password updated successfully!");
    setTimeout(() => setMessage(""), 3500);
  };

  return (
    <div
      style={{
        ...styles.page,
        background: darkMode
          ? colors.dark
          : `linear-gradient(135deg, #FFE6B0 0%, ${themeColor} 100%)`,
        color: darkMode ? "#fff5e6" : "#222",
      }}
    >
      <style>{`
        @media (max-width: 900px) {
          .settings-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
        .settings-card:focus-within, .settings-card:hover {
          box-shadow: 0 8px 32px 0 #ffab5f3c;
          border-color: #FFAB5F;
          transform: translateY(-2px) scale(1.01);
        }
        .settings-card {
          transition: box-shadow 0.25s, border-color 0.25s, transform 0.18s;
        }
        .avatar-upload:hover { opacity: 0.85; }
        .color-dot {
          width: 24px; height: 24px; border-radius: 50%; border: 2px solid #fff; margin-right: 8px; cursor: pointer;
          display: inline-block; box-shadow: 0 2px 8px #ffab5f55;
        }
        .color-dot.selected { border: 2.5px solid #7B4019; }
      `}</style>

      {/* Sticky Navigation Bar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: darkMode ? colors.dark : colors.bg,
          borderBottom: `1px solid ${colors.accent}33`,
          padding: "10px 0 8px 0",
          marginBottom: 32,
          boxShadow: "0 2px 12px #ffab5f11",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 900,
          marginLeft: "auto",
          marginRight: "auto",
        }}
        aria-label="Settings Navigation"
      >
        <Link href="/" passHref>
          <button
            className="nav-btn"
            style={{
              marginLeft: 16,
              padding: "8px 18px",
              background: themeColor,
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
        <span style={{ color: colors.primary, fontWeight: 700, fontSize: 22, letterSpacing: 0.5 }}>
          <span role="img" aria-label="Settings" style={{ marginRight: 8 }}>⚙️</span>
          Settings
        </span>
        <span style={{ width: 90 }} />
      </nav>

      {/* Success/Error Message */}
      {message && (
        <div
          style={{
            backgroundColor: darkMode ? "#444" : "#fff",
            padding: "12px 20px",
            borderRadius: "10px",
            margin: "0 auto 24px auto",
            color: darkMode ? "#ffe" : colors.primary,
            border: "1px solid #ddd",
            fontWeight: 500,
            boxShadow: "0 2px 8px rgba(255,183,77,0.08)",
            maxWidth: 600,
            textAlign: "center",
          }}
          role="alert"
        >
          {message}
        </div>
      )}

      {/* Main Settings Grid */}
      <div className="settings-grid" style={styles.grid}>
        {/* Preferences */}
        <section className="settings-card" tabIndex={0} style={styles.card} aria-labelledby="preferences-title">
          <h2 id="preferences-title" style={styles.title}>
            {icons.preferences} Preferences
          </h2>
          <p style={styles.desc}>Customize your experience and language.</p>
          <label style={styles.label}>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              style={{ marginRight: "10px" }}
              aria-checked={darkMode}
            />
            Enable Dark Mode
          </label>
          <label style={styles.label}>
            Theme Color:
            <span style={{ display: "flex", alignItems: "center", marginTop: 8 }}>
              {["#FF7F32", "#FFAB5F", "#FFE191", "#7B4019", "#ff4d4f"].map((c) => (
                <span
                  key={c}
                  className={`color-dot${themeColor === c ? " selected" : ""}`}
                  style={{ background: c }}
                  onClick={() => setThemeColor(c)}
                  title={c}
                  tabIndex={0}
                  aria-label={`Select theme color ${c}`}
                  onKeyDown={e => { if (e.key === "Enter") setThemeColor(c); }}
                />
              ))}
            </span>
          </label>
          <label style={styles.label}>
            Language:
            <select
              name="language"
              value={userInfo.language}
              onChange={handleInputChange}
              style={styles.input}
              aria-label="Select Language"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Tamil</option>
              <option>Malayalam</option>
              <option>Telugu</option>
            </select>
          </label>
        </section>

        {/* Profile Info with Avatar */}
        <section className="settings-card" tabIndex={0} style={styles.card} aria-labelledby="profile-title">
          <h2 id="profile-title" style={styles.title}>
            {icons.profile} Profile
          </h2>
          <p style={styles.desc}>Manage your personal information and bio.</p>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
            <img
              src={userInfo.avatar}
              alt="Profile"
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                border: `3px solid ${themeColor}`,
                objectFit: "cover",
                marginRight: 18,
                background: "#fff9f3",
                boxShadow: "0 2px 8px #ffab5f33",
                transition: "opacity 0.2s",
                cursor: "pointer",
              }}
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
            <span style={{ fontSize: 13, color: "#b8875b" }}>
              Click image to upload a new photo
            </span>
          </div>
          <form onSubmit={handleSubmit} autoComplete="off">
            <label style={styles.label}>
              Full Name:
              <input
                type="text"
                name="name"
                value={userInfo.name}
                onChange={handleInputChange}
                style={styles.input}
                aria-label="Full Name"
              />
            </label>
            <label style={styles.label}>
              Email:
              <input
                type="email"
                name="email"
                value={userInfo.email}
                onChange={handleInputChange}
                style={styles.input}
                aria-label="Email"
              />
            </label>
            <label style={styles.label}>
              Gender:
              <select
                name="gender"
                value={userInfo.gender}
                onChange={handleInputChange}
                style={styles.input}
                aria-label="Gender"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label style={styles.label}>
              Date of Birth:
              <input
                type="date"
                name="dob"
                value={userInfo.dob}
                onChange={handleInputChange}
                style={styles.input}
                aria-label="Date of Birth"
              />
            </label>
            <label style={styles.label}>
              Bio:
              <textarea
                name="bio"
                value={userInfo.bio}
                onChange={handleInputChange}
                rows={3}
                style={{ ...styles.input, resize: "vertical" }}
                aria-label="Profile Bio"
              />
            </label>
            <button type="submit" style={styles.button}>
              Save Changes
            </button>
          </form>
        </section>

        {/* Security */}
        <section className="settings-card" tabIndex={0} style={styles.card} aria-labelledby="security-title">
          <h2 id="security-title" style={styles.title}>
            {icons.security} Security
          </h2>
          <p style={styles.desc}>Keep your account safe with password and 2FA.</p>
          <form onSubmit={handlePasswordSubmit} autoComplete="off">
            <label style={styles.label}>
              Current Password:
              <input
                type="password"
                name="current"
                value={passwords.current}
                onChange={handlePasswordChange}
                style={styles.input}
                aria-label="Current Password"
              />
            </label>
            <label style={styles.label}>
              New Password:
              <input
                type="password"
                name="new"
                value={passwords.new}
                onChange={handlePasswordChange}
                style={styles.input}
                aria-label="New Password"
              />
            </label>
            <label style={styles.label}>
              Confirm New Password:
              <input
                type="password"
                name="confirm"
                value={passwords.confirm}
                onChange={handlePasswordChange}
                style={styles.input}
                aria-label="Confirm New Password"
              />
            </label>
            <button type="submit" style={styles.button}>
              Update Password
            </button>
          </form>
          <div style={{ height: 18 }} />
          <label style={styles.label}>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={() => setNotificationsEnabled(!notificationsEnabled)}
              style={{ marginRight: "10px" }}
              aria-checked={notificationsEnabled}
            />
            Enable Email Notifications
          </label>
          <label style={styles.label}>
            <input
              type="checkbox"
              checked={twoFactorEnabled}
              onChange={() => setTwoFactorEnabled(!twoFactorEnabled)}
              style={{ marginRight: "10px" }}
              aria-checked={twoFactorEnabled}
            />
            Enable Two-Factor Authentication
            <span
              style={{
                marginLeft: 8,
                color: "#FF7F32",
                fontSize: 14,
                cursor: "pointer",
              }}
              title="Adds an extra layer of security to your account"
              aria-label="About Two-Factor Authentication"
            >
              ⓘ
            </span>
          </label>
        </section>

        {/* Danger Zone */}
        <section className="settings-card" tabIndex={0} style={{ ...styles.card, backgroundColor: "#fff0e0", border: "1px solid #ffaaaa" }} aria-labelledby="danger-zone-title">
          <h2 id="danger-zone-title" style={{ ...styles.title, color: colors.danger }}>
            {icons.danger} Danger Zone
          </h2>
          <p style={{ ...styles.desc, color: "#b71c1c" }}>
            Deleting your account is permanent and cannot be undone.
          </p>
          <button
            className="danger-btn"
            onClick={() =>
              confirm("Are you sure you want to deactivate your account?")
            }
            style={{
              ...styles.button,
              backgroundColor: colors.danger,
              border: "none",
              fontWeight: "bold",
            }}
            aria-label="Deactivate Account"
          >
            Deactivate Account
          </button>
        </section>
      </div>
    </div>
  );
}

// Enhanced Styles
const styles = {
  page: {
    position: "relative",
    minHeight: "100vh",
    padding: "0 0 32px 0",
    fontFamily: "'Segoe UI', sans-serif",
    overflow: "hidden",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "32px",
    maxWidth: 900,
    margin: "0 auto",
    zIndex: 2,
    position: "relative",
  },
  card: {
    backgroundColor: "#ffffffee",
    padding: "32px 28px 28px 28px",
    borderRadius: "18px",
    marginBottom: "0",
    boxShadow: "0 6px 24px rgba(0,0,0,0.06)",
    border: "1.5px solid #fff4e3",
    transition: "box-shadow 0.2s, border-color 0.2s",
    outline: "none",
    minHeight: 320,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: "1.22rem",
    marginBottom: "10px",
    fontWeight: 700,
    letterSpacing: 0.2,
    display: "flex",
    alignItems: "center",
  },
  desc: {
    fontSize: 15,
    color: "#b8875b",
    marginBottom: 16,
    marginTop: -2,
  },
  label: {
    display: "block",
    marginBottom: "14px",
    fontWeight: 500,
    fontSize: 15,
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "4px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    background: "#fff9f3",
  },
  button: {
    marginTop: "16px",
    padding: "12px 24px",
    backgroundColor: "#FF7F32",
    color: "#fff",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    transition: "0.2s ease",
    boxShadow: "0 2px 8px #ffab5f33",
  },
};
