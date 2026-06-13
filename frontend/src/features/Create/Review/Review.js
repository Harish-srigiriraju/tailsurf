"use client";
import React from "react";
import ProfileSection from "./ProfileSection";
import { useSelector } from "react-redux";
import { FiUser, FiMapPin, FiMail, FiPhone, FiFileText, FiImage, FiShare2 } from "react-icons/fi";
import PhotoGrid from "../Photos/PhotoGrid";

const ReviewItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 py-2 border-b border-gray-200 last:border-0">
    <span className="text-gray-400 mt-0.5">{icon}</span>
    <div>
      <p className="text-[11px] text-gray-400">{label}</p>
      <p className="text-[13px] text-gray-900 font-medium">{value || <span className="text-gray-300 italic">Not provided</span>}</p>
    </div>
  </div>
);

function ReviewProfile() {
  const formData = useSelector((state) => state.form);
  const uploadedPhotos = useSelector((state) => state.form.photoGallery);
  const profileData = useSelector((state) => state.profile);
  const services = formData?.services || [];
  const testimonials = formData?.testimonials || [];
  const social = formData?.socialMediaUrls || {};

  const formatUnit = (u) => u === "THIRTY_MIN" ? "30 min" : u === "Hourly" ? "Hour" : u;

  return (
    <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
      <div className="w-full max-w-2xl mx-auto">
        <header className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>Review Your Profile</h2>
          <span className={`${profileData?.isEdit ? 'hidden' : ''} text-[11px] font-bold px-3 py-1 rounded-full`} style={{ background: '#655CBC', color: '#fff' }}>
            Step 6 of 6
          </span>
        </header>
        <p className="text-gray-500 text-sm mb-8">Review all your information before submitting.</p>

        {/* Personal Information */}
        <ProfileSection title="Personal Information">
          <ReviewItem icon={<FiUser className="text-sm" />} label="Name" value={`${formData.firstName || ""} ${formData.lastName || ""}`.trim()} />
          <ReviewItem icon={<FiMail className="text-sm" />} label="Email" value={formData.email} />
          <ReviewItem icon={<FiPhone className="text-sm" />} label="Phone" value={formData.phone} />
          <ReviewItem icon={<FiMapPin className="text-sm" />} label="Location" value={[formData.city, formData.state, formData.zipCode].filter(Boolean).join(", ")} />
          <ReviewItem icon={<FiFileText className="text-sm" />} label="Bio" value={formData.bio} />
        </ProfileSection>

        {/* Services */}
        <ProfileSection title="Services">
          {services.length > 0 ? (
            <div className="space-y-2">
              {services.map((s, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                  <span className="text-[13px] text-gray-900 font-medium capitalize">{s.serviceName}</span>
                  <span className="text-[12px] text-[#655CBC] font-semibold">${s.price} / {formatUnit(s.priceType)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-gray-300 italic">No services added</p>
          )}
        </ProfileSection>

        {/* Photos — uses same PhotoGrid as Photos step for consistent display */}
        <ProfileSection title="Photos">
          {uploadedPhotos && uploadedPhotos.length > 0 ? (
            <PhotoGrid uploadedPhotos={uploadedPhotos} isReview={true} />
          ) : (
            <p className="text-[13px] text-gray-300 italic">No photos uploaded</p>
          )}
        </ProfileSection>

        {/* Testimonials */}
        <ProfileSection title="Testimonials">
          {testimonials.filter(t => t?.testimonial?.trim()).length > 0 ? (
            <div className="space-y-3">
              {testimonials.filter(t => t?.testimonial?.trim()).map((t, i) => (
                <div key={i} className="py-2 border-b border-gray-200 last:border-0">
                  <p className="text-[13px] text-gray-700 italic">"{t.testimonial}"</p>
                  <p className="text-[12px] text-gray-900 font-semibold mt-1">— {t.customerName || "Anonymous"}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-gray-300 italic">No testimonials added (optional)</p>
          )}
        </ProfileSection>

        {/* Social Media */}
        <ProfileSection title="Social Media">
          <ReviewItem icon={<FiShare2 className="text-sm" />} label="Instagram" value={social.instagram} />
          <ReviewItem icon={<FiShare2 className="text-sm" />} label="Facebook" value={social.facebook} />
          <ReviewItem icon={<FiShare2 className="text-sm" />} label="TikTok" value={social.tiktok} />
        </ProfileSection>
      </div>
    </section>
  );
}

export default ReviewProfile;
