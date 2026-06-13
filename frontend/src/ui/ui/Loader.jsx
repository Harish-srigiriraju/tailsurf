import React from "react";
import { FaDog } from "react-icons/fa";

export const LoaderUi = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white text-gray-600">
      <div className="animate-bounce-slow">
        <FaDog size={60} style={{ color: '#43623D' }} className="drop-shadow-sm" />
      </div>
      <div className="mt-5 text-[13px] font-medium flex items-center gap-1 text-gray-400">
        Loading
        <span className="dots-loader ml-1 w-6 flex gap-1">
          <span className="dot dot1 rounded-full w-1.5 h-1.5" style={{ background: '#43623D' }}></span>
          <span className="dot dot2 rounded-full w-1.5 h-1.5" style={{ background: '#43623D' }}></span>
          <span className="dot dot3 rounded-full w-1.5 h-1.5" style={{ background: '#43623D' }}></span>
        </span>
      </div>
    </div>
  );
};
