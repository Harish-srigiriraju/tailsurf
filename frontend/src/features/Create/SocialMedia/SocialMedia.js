"use client";
import React from "react";

import ProfileInputField from "./ProfileInputField";
import { useSelector } from "react-redux";

function SocialMediaForm() {

  const profileData = useSelector((state) => state.profile);

  return (
    <main className="w-full">
      <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
        <header className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Social Media
          </h2>
          <span className={`${profileData?.isEdit ? "hidden" : ""} text-[11px] font-bold px-3 py-1 rounded-full`} style={{ background: '#3B5AE6', color: '#fff' }}>
            Step 5 of 6
          </span>
        </header>

        <p className="text-gray-500 text-sm mb-8">
          Add your social media profiles to connect with more pet owners.
        </p>

        <ProfileInputField
          label="Instagram Profile"
          placeholder="https://www.instagram.com/yourusername"
          helperText="Add your Instagram account link if you intend to add to the profile."
          name="instagram"
        />

        <ProfileInputField
          label="Facebook Profile"
          placeholder="https://www.facebook.com/yourusername"
          helperText="Add your Facebook account link if you intend to add to the profile."
          name="facebook"
        />

        <ProfileInputField
          label="TikTok Profile"
          placeholder="https://www.tiktok.com/@yourusername"
          helperText="Add your TikTok profile link if you have one."
          name="tiktok"
        />

      </section>
    </main>
  );
}

export default SocialMediaForm;
