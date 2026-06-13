"use client";
import * as React from "react";

export default function NavigationButtons({ onPrevious, onNext }) {
  return (
    <div className="flex justify-between mt-5 max-md:flex-col max-md:gap-2.5">
      <button
        onClick={onPrevious}
        className="px-5 py-2.5 text-[13px] bg-white rounded border cursor-pointer border-gray-200 text-gray-400 max-sm:text-base"
      >
        Previous
      </button>
      <button
        onClick={onNext}
        className="px-5 py-2.5 text-[13px] bg-white rounded border cursor-pointer border-gray-200 text-gray-400 max-sm:text-base"
      >
        Next
      </button>
    </div>
  );
}

