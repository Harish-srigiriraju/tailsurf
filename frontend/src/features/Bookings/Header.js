import React from "react";
import { FaRegClock } from "react-icons/fa";
import { Link } from "react-router-dom";

function Header() {
  const userName = sessionStorage.getItem('userName');
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const now = new Date();
  const localTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const localDate = now.toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <header className="relative p-5 bg-white shadow-sm rounded-b-lg">

  <nav className="absolute top-7 left-8 flex items-center gap-2 text-sm font-inter font-medium text-[#43623D]">
    <Link to='/' className="hover:underline hover:text-[#3B5AE6] transition-colors">Home</Link>
    <span className="mx-1 text-[#43623D]/40">&#8250;</span>
    <Link to='/profile' className="hover:underline hover:text-[#3B5AE6] transition-colors">Profile</Link>
  </nav>
      {/* Timezone & Local Time */}
      <div className="absolute top-4 right-8 flex  items-center z-10  bg-gray-30 text-gray-700 gap-2.5  shadow-sm">
      
        
        <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-medium">
          <FaRegClock/>
          {timeZone}
        </span>
        <span className="text-xs  ">
          {localDate}, {localTime}
        </span>
      </div>
      {/* Main Title */}
      <h1 className="text-[#222222] text-center font-semibold text-[15px] md:text-lg">
        {userName ? `${userName}'s Pet Sitting Services` : "Pet Sitting Services"}
      </h1>
      <p className="text-gray-400 w-full md:w-[40%] text-center m-auto py-5 text-base md:text-lg">
        Book your pet sitting appointments with ease. Select available dates and times that work
        for you and your furry friend.   </p>
    
 
    </header>
  );
}

export default Header;