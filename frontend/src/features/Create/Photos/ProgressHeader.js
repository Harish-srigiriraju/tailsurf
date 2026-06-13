import React from "react";
import { useSelector } from "react-redux";

const ProgressHeader = () => {
  const isEdit = useSelector((state) => state.profile.isEdit);

  return (
    <header className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>Photos</h2>
        <span className={`${isEdit ? 'hidden' : ''} text-[11px] font-bold px-3 py-1 rounded-full`} style={{ background: '#3B5AE6', color: '#fff' }}>
          Step 3 of 6
        </span>
      </div>
      <p className="text-gray-500 text-sm mb-4">
        Upload photos of you with pets. You need to upload at least 4 photos.
      </p>
      <p className="text-sm font-semibold text-gray-700">
        Upload a picture with you and a pet in it (not just the pet) <span className="text-red-400">*</span>
      </p>
    </header>
  );
};

export default ProgressHeader;
