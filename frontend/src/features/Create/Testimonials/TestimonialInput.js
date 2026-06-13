import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setTestimonial } from "../../../store/slice/formSlice";

function TestimonialInput({ index }) {
  const dispatch = useDispatch();
  const testimonialData = useSelector((state) => state.form.testimonials[index] || {});

  const handleTestimonialChange = (e) => {
    const limitedWords = e.target.value.split(/\s+/).slice(0, 40).join(" ");
    dispatch(setTestimonial({ index, key: "testimonial", value: limitedWords }));
  };

  const handleCustomerNameChange = (e) => {
    dispatch(setTestimonial({ index, key: "customerName", value: e.target.value }));
  };

  const wordCount = (testimonialData.testimonial || "").trim().split(/\s+/).filter(Boolean).length;

  return (
    <section className="bg-gray-50 rounded-xl border-2 border-gray-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Testimonial {index + 1}</h3>
        <span className="text-[11px] text-gray-400">{wordCount}/40 words</span>
      </div>
      <textarea
        name="testimonial"
        value={testimonialData.testimonial || ""}
        placeholder="Enter testimonial from a previous customer..."
        className="w-full px-4 py-3 text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-[#3B5AE6] focus:ring-1 focus:ring-[#3B5AE6]/20 outline-none transition-all resize-none h-20"
        onChange={handleTestimonialChange}
      />
      <div className="mt-3">
        <label className="text-sm font-semibold text-gray-700">
          Customer Name
        </label>
        <input
          name="customerName"
          type="text"
          value={testimonialData.customerName || ""}
          placeholder="Full name"
          className="w-full mt-1 px-4 py-3 text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-[#3B5AE6] focus:ring-1 focus:ring-[#3B5AE6]/20 outline-none transition-all"
          onChange={handleCustomerNameChange}
        />
      </div>
    </section>
  );
}

export default TestimonialInput;
