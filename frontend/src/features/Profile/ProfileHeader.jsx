import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const navItems = [
  { label: "Dashboard", href: "/dashboard", handle: () => {} },
  {
    label: "Logout",
    href:'/',
    handle: () => {
      sessionStorage.clear();
      window.location.href = "/";
    },
  },
];

const ProfileHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isUser = sessionStorage.getItem("jwt_token") ? true : false;

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen]);

  if (!isUser) return null;

  return (
    <header
      className={`  backdrop-blur-md bg-[#655CBC]/90 shadow-lg w-full px-4 sm:px-6 py-4 flex items-center justify-between relative z-50  `}
    >
      {/* Desktop Nav */}
      <nav className="hidden md:flex w-full justify-end  gap-6">
        {navItems.map((item) => (
          <Link to={item.href}>
            <button
              onClick={(e) => {
                if (!item.href) e.preventDefault(); // prevent navigation if href is not provided
                if (item.handle) item.handle();
                setMenuOpen(false);
              }}
              className="font-medium text-white/90 px-3 py-1 rounded-lg text-base hover:bg-white/10 hover:text-blue-300 transition-all duration-200"
            >
              {item.label}
            </button>
          </Link>
        ))}
      </nav>

      {/* Hamburger Button */}
      <button
        className="md:hidden text-black focus:outline-none z-50  "
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle menu"
      >
        {menuOpen ? (
          <FaTimes className="absolute right-5 top-4 z-50" size={28} />
        ) : (
          <FaBars className="absolute right-5 top-4 " size={28} />
        )}
      </button>

      {/* Backdrop Overlay */}
      <div
        className={`  fixed inset-0 bg-black bg-opacity-40 transition-opacity duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        } z-40 md:hidden`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Nav Menu */}
      <aside
        className={` ${
          menuOpen ? "fixed h-screen" : "hidden"
        }  top-0 right-0  w-4/5 max-w-xs bg-white shadow-2xl   transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 flex flex-col pt-20 px-6 z-40 md:hidden`}
      >
        {navItems.map((item) => (
           <Link to={item.href}>
            <button
              onClick={(e) => {
                if (!item.href) e.preventDefault(); // prevent navigation if href is not provided
                if (item.handle) item.handle();
                setMenuOpen(false);
              }}
             className="text-gray-800 font-medium text-lg px-3 py-2 rounded-lg hover:bg-indigo-100 hover:text-indigo-700 transition-all duration-200"
         >
              {item.label}
            </button>
          </Link>
        ))}

          
      </aside>
    </header>
  );
};

export default ProfileHeader;
