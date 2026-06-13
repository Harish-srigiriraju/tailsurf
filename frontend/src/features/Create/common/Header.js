import React from "react";

export default function Header(){
    return (
        <header className="flex flex-col w-full bg-gray-50">
            <div className="w-3/5 rounded-md bg-gray-900 h-[18px] max-md:w-6/12 max-sm:w-full" />
            <nav className="flex justify-between px-0 py-2.5 max-md:flex-col max-md:items-center max-sm:hidden">
            <button className="px-5 py-0 text-[13px] text-gray-400 max-md:px-0 max-md:py-1.5">
                Personal Info
            </button>
            <button className="px-5 py-0 text-[13px] text-gray-400 max-md:px-0 max-md:py-1.5">
                Photos
            </button>
            <button className="px-5 py-0 text-[13px] text-gray-400 max-md:px-0 max-md:py-1.5">
                Testimonials
            </button>
            <button className="px-5 py-0 text-[13px] text-gray-400 max-md:px-0 max-md:py-1.5">
                Social Media
            </button>
            <button className="px-5 py-0 text-[13px] text-gray-400 max-md:px-0 max-md:py-1.5">
                Review
            </button>
            </nav>
      </header>
    )
}