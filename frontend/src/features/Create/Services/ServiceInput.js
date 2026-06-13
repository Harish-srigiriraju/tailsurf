import React from "react";

const ServiceInput = ({ label, placeholder, required = false }) => {
  return (
    <div className="flex flex-col">
      <label className="mb-1.5 text-[13px] text-gray-600">
        <span>{label}</span>
        {required && <span className="text-red-300">*</span>}
      </label>
      <div className="flex items-center p-2.5 bg-white rounded border border-gray-200">
        <input
          type="text"
          placeholder={placeholder}
          className="text-lg text-gray-400 flex-grow outline-none"
        />
      
      </div>
    </div>
  );
};

export default ServiceInput;
