"use client";
import React from "react";
import TestimonialInput from "./TestimonialInput";
import { useSelector } from "react-redux";

function TestimonialsForm() {
  const editTag = useSelector((state) => state.profile.isEdit);

  return (
    <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
      <header className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Testimonials
        </h2>
        <span className={`${editTag ? "hidden" : ""} text-[11px] font-bold px-3 py-1 rounded-full`} style={{ background: '#3B5AE6', color: '#fff' }}>
          Step 4 of 6
        </span>
      </header>

      <p className="text-gray-500 text-sm mb-1">
        Add testimonials from previous customers (about 40 words each).
      </p>
      <p className="text-gray-400 text-[12px] italic mb-8">
        These are optional — you can skip this step and add them later from your dashboard.
      </p>

      <div className="space-y-6">
        <TestimonialInput index={0} />
        <TestimonialInput index={1} />
        <TestimonialInput index={2} />
      </div>
    </section>
  );
}

export default TestimonialsForm;
