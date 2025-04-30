"use client";
import React, { useState } from "react";
import {AppBar, Box,  Toolbar, IconButton, Drawer, List, ListItem,ListItemIcon,ListItemText, Avatar,} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import MailIcon from "@mui/icons-material/Mail";
import MessageIcon from "@mui/icons-material/Message";
import GridViewIcon from "@mui/icons-material/GridView";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import Image from "next/image";
import logo from '../../Assert/Logo.png'
import "./css/Navbar.css";

const darkOrange = "#D35400";

export default function LoginNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: "Home", icon: <HomeIcon />, link: "/" },
    { text: "Matches", icon: <PersonIcon />, link: "/matches" },
    { text: "Mailbox", icon: <MailIcon />, link: "/mailbox" },
    { text: "Messages", icon: <MessageIcon />, link: "/messages" },
    { text: "Services", icon: <GridViewIcon />, link: "/services" },
  ];

  const drawer = (
    <Box sx={{ width: 250, bgcolor: "white" }} role="presentation" onClick={handleDrawerToggle}>
     <List>
  {menuItems.map((item) => (
    <ListItem 
      key={item.text} 
      component={Link} 
      href={item.link} 
      sx={{ cursor: "pointer" }}
    >
      <ListItemIcon sx={{ color: darkOrange }}>{item.icon}</ListItemIcon>
      <ListItemText primary={item.text} sx={{ color: darkOrange }} />
    </ListItem>
  ))}
</List>

    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
<AppBar
  position="static"
  style={{ backgroundColor: "white", height: "100px" }}
  sx={{ boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)" }}
>
        <Toolbar sx={{ justifyContent: "space-between" }} style={{ top: "20px" }}>
          <IconButton size="large" edge="start" sx={{ display: { md: "none" } }} onClick={handleDrawerToggle}>
            <MenuIcon sx={{ color: "black" }} />
          </IconButton>
          <Toolbar>
  <Box sx={{ width: 150, height: 50, position: "relative" }}>
    <Image 
      src={logo} 
      alt="Logo" 
      layout="fill"
      objectFit="contain"
      priority
    />
  </Box>
</Toolbar>

         

        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle}>
        {drawer}
      </Drawer>
    </Box>
  );
}
