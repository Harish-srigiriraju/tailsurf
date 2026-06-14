"use client";
import * as React from "react";

export default function FormField({
  name,
  label,
  placeholder,
  value,
  onChange,
  maxlength,
  required = false,
  fullWidth = false,
  multiline = false,
  height,
  wordCount = false,
  wordLimit = 50,
}) {
  const handleChange = (e) => {
    let inputValue = e.target.value;
    if (multiline) {
      const words = inputValue.trim().split(/\s+/).filter(Boolean);
      if (words.length <= wordLimit) {
        onChange(e);
      } else {
        inputValue = words.slice(0, wordLimit).join(" ");
        onChange({ ...e, target: { ...e.target, value: inputValue } });
      }
    } else {
      onChange(e);
    }
  };

  return (
    <div className={`w-full flex flex-col ${fullWidth ? "flex-1" : ""} gap-1.5`}>
      <div className="flex items-center">
        <label className="text-sm font-semibold text-gray-700">
          {label}
        </label>
        {required && <span className="text-sm text-red-400 ml-0.5">*</span>}
      </div>
      {multiline ? (
        <textarea
          name={name}
          placeholder={placeholder}
          className={`px-4 py-3 text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all resize-none ${
            height ? height : "h-[120px]"
          }`}
          value={value}
          required={required}
          onChange={handleChange}
        />
      ) : (
        <input
          name={name}
          type="text"
          placeholder={placeholder}
          value={value}
          required={required}
          maxLength={maxlength}
          onChange={handleChange}
          className="w-full px-4 py-3 text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all"
        />
      )}
      {wordCount && multiline && (
        <span className="self-end text-[11px] text-gray-500">
          {value?.trim().split(/\s+/).filter(Boolean).length}/{wordLimit} words
        </span>
      )}
    </div>
  );
}
