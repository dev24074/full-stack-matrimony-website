"use client";
import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import MailIcon from "@mui/icons-material/Mail";
import MessageIcon from "@mui/icons-material/Message";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import GridViewIcon from "@mui/icons-material/GridView";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import Image from "next/image";
import logo from "../../Assert/Logo.png";
import imag from "../../Assert/Myimg.png";
import "./css/Navbar.css";

const darkOrange = "#D35400";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState(null);
  const [Registeruser, setRegisteruser] = useState(null);
  const [userregisternumber, setRegisterNumber] = useState([]);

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
console.log("User Data",data);

        if (response.ok && data?.Rigsternumber) {
          setRegisterNumber(data.Rigsternumber);
        }
      } catch (error) {
        console.error("Error fetching register number:", error);
      }
    };

    fetchRegisterNumber();
  }, []);
  console.log("Rigsternumber", userregisternumber);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!userregisternumber) return;
        const response = await fetch(`/api/userDataperson?registerNumber=${userregisternumber}`);
        const data = await response.json();
console.log(data,"User Register");

        setRegisteruser(data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchData();
  }, [userregisternumber]);

  const menuItems = [
    { text: "Home", icon: <HomeIcon />, link: "/" },
    { text: "Matches", icon: <PersonIcon />, link: "/Matches" },
    { text: "Mailbox", icon: <MailIcon />, link: "/Mailbox" },
    { text: "Messages", icon: <MessageIcon />, link: "/Messages" },
    { text: "Search", icon: <SearchIcon />, link: "/Search" },
    { text: "Services", icon: <GridViewIcon />, link: "/Services" },
    { text: "Notification", icon: <NotificationsIcon />, link: "/Notification" },
  ];

  const drawer = (
    <Box sx={{ width: 250, bgcolor: "white" }} onClick={() => setMobileOpen(false)}>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} component={Link} href={item.link} sx={{ cursor: "pointer" }}>
            <ListItemIcon sx={{ color: darkOrange }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} sx={{ color: darkOrange }} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: "white", height: "80px", boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          
          <IconButton size="large" edge="start" sx={{ display: { md: "none" } }} onClick={() => setMobileOpen(true)}>
            <MenuIcon sx={{ color: "black" }} />
          </IconButton>

          <Box sx={{ width: 120, height: 40, position: "relative" }}>
            {/* <Image src={logo} alt="Logo" layout="fill" objectFit="contain" priority /> */}
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {menuItems.map((item) => (
              <Link key={item.text} href={item.link} passHref>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "black",
                    textDecoration: "none",
                    gap: 1,
                    fontSize: "20px",
                    "& svg": { color: darkOrange, fontSize: "26px" },
                  }}
                >
                  {item.icon}
                  {item.text}
                </Box>
              </Link>
            ))}
          </Box>

          <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center">
            <Image style={{height:'50px'}}
            width={50} 
            height={50}
            className="rounded-full"
            src={Registeruser?.image_url?.[0] || "/default-user.png"}
            alt="User"
/>            </button>
            {isOpen && (
              <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-md w-44">
                <div className="px-4 py-3 text-sm text-gray-900">
                  <div className="font-medium">{userregisternumber|| "N/A"}</div>
                  {Registeruser?.email || "No Email"}<br></br>
                   {Registeruser?.Broker_Id || ""}

                </div>

                <ul className="py-2 text-sm text-gray-700">
                  <li>
                    <a href="/Dashboard" className="block px-4 py-2 hover:bg-gray-100">Dashboard</a>
                  </li>
                  <li>
                    <a href="/Settings" className="block px-4 py-2 hover:bg-gray-100">Settings</a>
                  </li>
                  <li>
                    <a href="/Earnings" className="block px-4 py-2 hover:bg-gray-100">Earnings</a>
                  </li>
                </ul>
                <div className="py-2">
                  <a
                    href="#"
                    onClick={() => { sessionStorage.removeItem("user"); window.location.href = "/login"; }}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign out
                  </a>
                </div>
              </div>
            )}
          </div>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        {drawer}
      </Drawer>
    </Box>
  );
}
