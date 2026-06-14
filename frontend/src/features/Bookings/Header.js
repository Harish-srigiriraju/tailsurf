import React from "react";
import { Link } from "react-router-dom";

function Header() {
  const userName = sessionStorage.getItem('userName');

  return (
    <header className="px-6 py-4 bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-sm font-bold text-gray-900">
            {userName ? `${userName}'s Pet Sitting` : "Pet Sitting Services"}
          </h1>
          <p className="text-[11px] text-gray-400 mt-0.5">Select a date and time to request</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#655CBC]/10 rounded-full">
          <span className="text-xs">🐾</span>
          <span className="text-[10px] font-bold text-[#655CBC] uppercase tracking-wider">Request a Session</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
