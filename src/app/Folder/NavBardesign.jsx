"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import MailIcon from "@mui/icons-material/Mail";
import MessageIcon from "@mui/icons-material/Message";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import GridViewIcon from "@mui/icons-material/GridView";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const colors = {
  primary: "#7B4019",
  secondary: "#FF7F32",
  accent: "#FFAB7A",
  light: "#FFF2CC",
  white: "#FFFFFF",
};

const menuItems = [
  { text: "Home", icon: <HomeIcon />, link: "/" },
  { text: "Matches", icon: <PersonIcon />, link: "/Matches" },
  { text: "Mailbox", icon: <MailIcon />, link: "/Mailbox" },
  { text: "Messages", icon: <MessageIcon />, link: "/Messages" },
  { text: "Search", icon: <SearchIcon />, link: "/Search" },
  { text: "Services", icon: <GridViewIcon />, link: "/Services" },
  { text: "Notification", icon: <NotificationsIcon />, link: "/Notification" },
];

export default function FixedAlignedNavbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    avatar: "",
  });

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (token) {
      setIsLoggedIn(true);
      setUserInfo({
        name: "John Doe",
        email: "john@example.com",
        avatar: "/api/placeholder/40/40",
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setIsLoggedIn(false);
    setUserInfo({ name: "", email: "", avatar: "" });
    setShowUserMenu(false);
    router.push("/login");
  };

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = () => {
      setShowMobileMenu(false);
      setShowUserMenu(false);
    };

    if (showMobileMenu || showUserMenu) {
      document.addEventListener("click", handleClickOutside);
      return () =>
        document.removeEventListener("click", handleClickOutside);
    }
  }, [showMobileMenu, showUserMenu]);

  return (
    <>
      <nav
        style={{
          background: colors.white,
          borderBottom: `2px solid ${colors.accent}`,
          boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "70px",
            padding: "0 16px",
            boxSizing: "border-box",
          }}
        >
          {/* Logo */}
          <div style={{ minWidth: "120px", maxWidth: "150px", flexShrink: 0 }}>
            <Link
              href="/"
              style={{
                textDecoration: "none",
                color: colors.primary,
                fontSize: "1.3rem",
                fontWeight: "bold",
                whiteSpace: "nowrap",
              }}
            >
              💕 SoulLink
            </Link>
          </div>

          {/* Desktop Nav */}
          <div
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              maxWidth: "calc(100% - 300px)",
              margin: "0 16px",
            }}
          >
            <ul
              style={{
                display: "flex",
                gap: "8px",
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              {menuItems.map((item) => (
                <li key={item.text}>
                  <Link
                    href={item.link}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "8px 12px",
                      color: colors.primary,
                      textDecoration: "none",
                      fontSize: "0.95rem",
                      borderRadius: "6px",
                      transition: "all 0.2s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = colors.light;
                      e.currentTarget.style.color = colors.secondary;
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = colors.primary;
                    }}
                  >
                    <span
                      style={{
                        marginRight: 6,
                        fontSize: "18px",
                        color: colors.secondary,
                      }}
                    >
                      {item.icon}
                    </span>
                    <span className="nav-text">{item.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minWidth: "120px",
              maxWidth: "180px",
              justifyContent: "flex-end",
              flexShrink: 0,
            }}
          >
            {/* Mobile Menu Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMobileMenu(!showMobileMenu);
              }}
              className="mobile-menu-btn"
              style={{
                width: "40px",
                height: "40px",
                background: colors.light,
                border: "none",
                borderRadius: "6px",
                color: colors.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {showMobileMenu ? <CloseIcon /> : <MenuIcon />}
            </button>

            {/* User Button */}
            {isLoggedIn ? (
              <div style={{ position: "relative", flexShrink: 0, zIndex: 999 }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowUserMenu(!showUserMenu);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "4px 8px",
                    border: `2px solid ${colors.accent}`,
                    borderRadius: "20px",
                    backgroundColor: colors.white,
                    cursor: "pointer",
                    overflow: "visible",
                  }}
                >
                  {userInfo.avatar ? (
                    <img
                      src={userInfo.avatar}
                      alt="Profile"
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <AccountCircleIcon
                      style={{ fontSize: 28, color: colors.primary }}
                    />
                  )}
                  <span
                    className="username-text"
                    style={{
                      color: colors.primary,
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                    }}
                  >
                    {userInfo.name?.split(" ")[0] || "User"}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {showUserMenu && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "48px",
                      backgroundColor: colors.white,
                      borderRadius: "12px",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                      border: `1px solid ${colors.light}`,
                      minWidth: "200px",
                      zIndex: 1000,
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div
                      style={{
                        padding: "16px",
                        borderBottom: `1px solid ${colors.light}`,
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 600,
                          color: colors.primary,
                          fontSize: "0.95rem",
                        }}
                      >
                        {userInfo.name}
                      </div>
                      <div
                        style={{
                          fontSize: "0.85rem",
                          color: colors.primary,
                          opacity: 0.7,
                        }}
                      >
                        {userInfo.email}
                      </div>
                    </div>
                    <div style={{ padding: "8px 0" }}>
                      <Link
                        href="/profile"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px 16px",
                          color: colors.primary,
                          textDecoration: "none",
                          fontSize: "0.9rem",
                        }}
                      >
                        <AccountCircleIcon style={{ fontSize: 18 }} />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        href="/settings"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px 16px",
                          color: colors.primary,
                          textDecoration: "none",
                          fontSize: "0.9rem",
                        }}
                      >
                        <SettingsIcon style={{ fontSize: 18 }} />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          width: "100%",
                          padding: "12px 16px",
                          border: "none",
                          backgroundColor: "transparent",
                          color: colors.secondary,
                          fontSize: "0.9rem",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        <LogoutIcon style={{ fontSize: 18 }} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  backgroundColor: colors.secondary,
                  color: colors.white,
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                }}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      {showMobileMenu && (
        <div
          style={{
            position: "absolute",
            top: "70px",
            left: 0,
            right: 0,
            backgroundColor: colors.white,
            borderTop: `1px solid ${colors.light}`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            zIndex: 999,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: "16px 0" }}>
            {menuItems.map((item) => (
              <li key={item.text}>
                <Link
                  href={item.link}
                  onClick={() => setShowMobileMenu(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "14px 24px",
                    color: colors.primary,
                    textDecoration: "none",
                    fontSize: "1rem",
                  }}
                >
                  <span style={{ marginRight: 16, color: colors.secondary }}>
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </Link>
              </li>
            ))}
            {isLoggedIn && (
              <li>
                <button
                  onClick={() => {
                    handleLogout();
                    setShowMobileMenu(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "14px 24px",
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    color: colors.secondary,
                    fontWeight: 600,
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  <LogoutIcon style={{ marginRight: 16 }} />
                  <span>Logout</span>
                </button>
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Media Query Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .nav-text,
          .username-text {
            display: none !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }
        .nav-text,
        .username-text {
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      `}</style>
    </>
  );
}
