"use client";
import React from "react";

function NavigationButtons() {
  const handlePrevious = () => {
    // Handle previous button click
  };

  const handleSubmit = () => {
    // Handle submit profile button click
  };

  return (
    <div className="flex justify-between mt-5 max-md:flex-col max-md:items-center max-sm:flex-col">
      <button
        onClick={handlePrevious}
        className="text-lg rounded cursor-pointer h-[45px] w-[120px] max-md:mb-2.5 max-md:w-full max-sm:mb-1.5 max-sm:w-full"
      >
        Previous
      </button>
      <button
        onClick={handleSubmit}
        className="text-lg rounded cursor-pointer h-[45px] w-[120px] max-md:mb-2.5 max-md:w-full max-sm:mb-1.5 max-sm:w-full"
      >
        Submit Profile
      </button>
    </div>
  );
}

export default NavigationButtons;
