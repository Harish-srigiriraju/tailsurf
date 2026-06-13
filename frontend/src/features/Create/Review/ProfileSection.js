import React from "react";

function ProfileSection({ title, children }) {
  return (
    <section className="mb-8">
      <h3 className="text-sm font-semibold text-[#655CBC] uppercase tracking-wider mb-3">
        {title}
      </h3>
      <div className="bg-gray-50 rounded-xl border-2 border-gray-200 p-4">
        {children}
      </div>
    </section>
  );
}

export default ProfileSection;
