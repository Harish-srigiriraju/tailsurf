import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import PersonalInfoForm from "./Personal/Personal";
import ServicesPricingForm from "./Services/Services";
import PhotoUploadForm from "./Photos/Photos";
import TestimonialsForm from "./Testimonials/Testimonials";
import SocialMediaForm from "./SocialMedia/SocialMedia";
import ReviewProfile from "./Review/Review";

import { submitUserProfile } from "../../services/createProfileService";
import { getuserProfileDetails } from "../../services/userProfileService";

import { toastr } from "../../utils/toastr";
import {
  setIsEdit,
  setIsFreshEdit,
  setUpdateNewData
} from "../../store/slice/profileSlice";
import { validateTabFields } from "../../utils/formValidations/createProfileValidations";
import { buildProfilePayload } from "../../utils/payloads/profilePayload";
import { setProfilePic } from "../../store/slice/formSlice";
import { generateYearSlots } from "../../services/booking/checkSlotsService";
import Breadcrumb from "../../components/BreadCrumb";
import { Logo } from "../../ui/ui/Logo";
import { DashboardLayout } from "../Admin/Admin";

// Live phone preview — mirrors actual profile page design
const LivePreview = ({ profileData }) => {
  const services = profileData?.services || [];
  const testimonials = profileData?.testimonials || [];
  const social = profileData?.socialMediaUrls || {};
  const photos = profileData?.photoGallery || [];
  const extractedPhotos = useSelector((state) => state.profile.extractedPhotoes) || [];
  const profilePicKey = useSelector((state) => state.form.profilePic);
  const [profilePic, setProfilePicUrl] = useState(null);

  useEffect(() => {
    const url = sessionStorage.getItem("profilePicUrl");
    if (url) setProfilePicUrl(url);
  }, [profilePicKey]);
  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "Hour" : type;

  return (
    <div className="hidden xl:block w-[320px] flex-shrink-0">
      <div className="sticky top-24">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-3 text-center">Live Preview</p>
        {/* Phone frame */}
        <div className="mx-auto w-[280px] rounded-[36px] border-[6px] border-gray-800 bg-white overflow-hidden shadow-2xl" style={{ height: 560 }}>
          <div className="overflow-y-auto h-full" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

            {/* Header — matches Contact.js green banner + white */}
            <div style={{ background: '#43623D' }} className="px-4 py-5">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#655CBC] to-[#AA7FFF] p-0.5 flex-shrink-0">
                  {profilePic ? (
                    <img src={profilePic} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center text-[13px] font-bold text-white">
                      {profileData?.firstName ? profileData.firstName.charAt(0).toUpperCase() : "🐾"}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-bold text-sm leading-tight truncate">
                    {profileData?.firstName || "Your"} {profileData?.lastName || "Name"}
                  </h3>
                  <p className="text-white/60 text-[8px] font-bold mt-0.5 uppercase truncate">
                    {services.length > 0
                      ? services.slice(0, 2).map(s => s.serviceName?.substring(0, 20)).join(" / ")
                      : "PET SITTER"}
                  </p>
                </div>
              </div>

              {profileData?.bio && (
                <p className="text-white/70 text-[9px] mt-3 leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{profileData.bio}</p>
              )}

              {profileData?.city && (
                <p className="text-white/40 text-[8px] mt-2">
                  {profileData.city}{profileData.state ? `, ${profileData.state}` : ""} {profileData.zipCode ? `(${profileData.zipCode})` : ""}
                </p>
              )}

              {/* Social buttons */}
              {(social.instagram || social.facebook || social.tiktok) && (
                <div className="flex gap-1.5 mt-3">
                  {social.facebook && (
                    <span className="flex items-center gap-1 px-2 py-1 rounded-full border border-white/20 text-white text-[7px]">
                      <img src="/images/profile/facebook.png" alt="" className="w-2.5 h-2.5 brightness-200" /> Facebook
                    </span>
                  )}
                  {social.instagram && (
                    <span className="flex items-center gap-1 px-2 py-1 rounded-full border border-white/20 text-white text-[7px]">
                      <img src="/images/profile/instagram.png" alt="" className="w-2.5 h-2.5 brightness-200" /> Instagram
                    </span>
                  )}
                  {social.tiktok && (
                    <span className="flex items-center gap-1 px-2 py-1 rounded-full border border-white/20 text-white text-[7px]">
                      TikTok
                    </span>
                  )}
                </div>
              )}

              {/* Contact button */}
              <button className="mt-3 px-4 py-1.5 text-white text-[8px] font-semibold rounded-full bg-gradient-to-r from-[#43623D] to-[#43623D]">
                Contact {profileData?.firstName || "Sitter"}
              </button>
            </div>

            {/* Services — matches Pricing.js gradient */}
            {services.length > 0 && (
              <div className="bg-gradient-to-r from-[#e8f0e6] to-[#d4e8cf] px-3 py-3 space-y-1.5">
                {services.map((s, i) => (
                  <div key={i} className="bg-white rounded-lg px-3 py-2 flex justify-between items-center gap-2 overflow-hidden">
                    <span className="text-[#655CBC] text-[9px] font-bold truncate min-w-0">{s.serviceName}</span>
                    <span className="text-[8px] text-[#655CBC] border border-[#655CBC] rounded-full px-2 py-0.5 whitespace-nowrap flex-shrink-0">
                      ${s.price} / {formatPrice(s.priceType)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Testimonials — matches Testimonials.js light purple */}
            {testimonials.filter(t => t?.testimonial?.trim()).length > 0 && (
              <div className="bg-[#f8f8f8] px-3 py-3">
                <p className="text-[#655CBC] text-[9px] font-semibold mb-2">Testimonials</p>
                {testimonials.filter(t => t?.testimonial?.trim()).map((t, i) => (
                  <div key={i} className="bg-white rounded-lg px-3 py-2 mb-1.5 last:mb-0 overflow-hidden">
                    <p className="text-[8px] text-[#1A1A1A] leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{t.testimonial}</p>
                    <p className="text-[8px] text-[#1A1A1A] font-bold mt-1 truncate">{t.customerName}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Gallery — horizontal scroll */}
            {(photos.length > 0 || extractedPhotos.length > 0) && (
              <div className="px-3 py-3">
                <p className="text-[9px] text-gray-400 uppercase font-semibold mb-2">Gallery ({(extractedPhotos.length > 0 ? extractedPhotos : photos).length} photos)</p>
                <div className="flex gap-1 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                  {(extractedPhotos.length > 0 ? extractedPhotos : photos).map((photo, i) => (
                    <div key={i} className="flex-shrink-0 w-16 h-16 rounded-md overflow-hidden bg-gray-100">
                      {photo?.preview ? (
                        <img src={photo.preview} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                      ) : typeof photo === 'string' && (photo.startsWith('http') || photo.startsWith('blob')) ? (
                        <img src={photo} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-lg bg-gray-50">📷</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer — matches Footer.js dark purple */}
            <div className="bg-[#655CBC] px-3 py-2 text-center">
              <p className="text-white/50 text-[7px]">&copy; 2026 Petreach</p>
            </div>
          </div>
        </div>

        {/* Profile link — like Linktree's "Selected Domain" */}
        <div className="mt-4 bg-white rounded-xl border border-gray-200 p-3">
          <p className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider mb-2">Your Profile Link</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="flex-shrink-0 mr-1.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <span className="text-[11px] text-gray-500 font-mono truncate">
                petreach.io/{profileData?.firstName?.toLowerCase() || "yourname"}
              </span>
            </div>
            <a
              href={`/profile/${profileData?.firstName?.toLowerCase() || "yourname"}-${sessionStorage.getItem("userId") || ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 px-3 py-2 bg-gray-900 text-white text-[10px] font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              VIEW
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Create() {
  const [currentTab, setCurrentTab] = useState(0);
  const tabNames = [
    "Personal Info",
    "Services",
    "Photos",
    "Testimonials",
    "Social Media",
    "Review"
  ];

  const profileData = useSelector((state) => state.form);
  const profileInfo = useSelector((state) => state.profile);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const editTag = profileInfo?.isEdit;
  const userID = sessionStorage.getItem("userId");

  useEffect(() => {
    const lastPart = window.location.pathname.split("/").filter(Boolean).pop();
    if (lastPart === "edit") {
      dispatch(setIsEdit(true));
      const fetchUserDetails = async () => {
        const userDetails = await getuserProfileDetails(userID);
        dispatch(setUpdateNewData(userDetails));
        dispatch(setProfilePic(userDetails.profilePhoto));
      };
      fetchUserDetails();
    }
  }, [dispatch, userID]);

  const nextTab = () => {
    const form = document.querySelector("form");
    const errors = validateTabFields(currentTab, profileData);
    if (profileInfo?.isEdit) dispatch(setIsFreshEdit(true));
    if (form.checkValidity() && errors.length === 0) {
      setCurrentTab((prev) => prev + 1);
      window.scrollTo(0, 0);
    } else {
      form.reportValidity();
      errors.forEach((err) => toastr.error(err));
    }
  };

  const prevTab = () => { setCurrentTab((prev) => prev - 1); window.scrollTo(0, 0); };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmitProfile = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const payload = buildProfilePayload(profileData);
      await submitUserProfile(userID, payload);
      await generateYearSlots(userID);
      toastr.success(editTag ? "Profile Successfully updated!" : "Profile submitted successfully!");
      !editTag && navigate("/profile-success");
    } catch (error) {
      toastr.error("Something went wrong while submitting the profile.");
    } finally {
      setSubmitting(false);
    }
  };

  const formContent = (
    <>
      {/* Progress bar — vibrant */}
      {!editTag && (
        <div className="w-full h-2 bg-gray-100 rounded-full mb-2 overflow-hidden">
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentTab + 1) / tabNames.length) * 100}%`, background: 'linear-gradient(90deg, #655CBC, #AA7FFF)' }}
          />
        </div>
      )}

      {/* Step indicator */}
      {!editTag && (
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">Step {currentTab + 1} of {tabNames.length}</p>
          <p className="text-sm font-semibold" style={{ color: '#655CBC' }}>
            {['📝 Tell us about you', '💼 Add your services', '📸 Show your work', '⭐ Client love', '🔗 Connect socials', '👀 Review & launch'][currentTab]}
          </p>
        </div>
      )}

        {/* Tab bar — scrollable on mobile */}
        <div className="w-full overflow-x-auto mb-6">
          <div className="flex items-center gap-1 px-1 py-1 bg-white border-2 border-gray-200 rounded-full min-w-max shadow-sm">
            {tabNames.map((name, idx) => (
              <button
                key={idx}
                className={`px-4 sm:px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap
                  ${currentTab === idx
                    ? "bg-[#655CBC] text-white shadow-sm"
                    : currentTab > idx
                    ? "text-[#655CBC] bg-[#f8f6ff]"
                    : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}
                `}
                onClick={() => setCurrentTab(idx)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Main content: form + preview */}
        <div className="flex gap-8">
          {/* Left — Form */}
          <div className="flex-1 min-w-0">
            <form onSubmit={(e) => e.preventDefault()} className="w-full">
              <div className="pb-6">
                {currentTab === 0 && <PersonalInfoForm />}
                {currentTab === 1 && <ServicesPricingForm />}
                {currentTab === 2 && <PhotoUploadForm />}
                {currentTab === 3 && <TestimonialsForm />}
                {currentTab === 4 && <SocialMediaForm />}
                {currentTab === 5 && <ReviewProfile />}
              </div>

              {/* Navigation — sticky at bottom */}
              <div className="flex justify-between items-center py-4 px-6 border-t border-gray-100 sticky bottom-0 bg-white z-10">
                <button
                  type="button"
                  onClick={prevTab}
                  disabled={currentTab < 1}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    currentTab < 1
                      ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                      : "bg-[#C8F169] text-[#262626] hover:bg-[#655CBC] hover:text-white hover:shadow-sm"
                  }`}
                >
                  Previous
                </button>

                {currentTab < tabNames.length - 1 ? (
                  <button
                    type="button"
                    onClick={editTag ? handleSubmitProfile : nextTab}
                    className="px-8 py-2.5 text-sm font-semibold bg-[#43623D] text-white rounded-full transition-all duration-200 hover:opacity-90 hover:shadow-sm"
                  >
                    {editTag ? "Save changes" : "Next"}
                  </button>
                ) : (
                  <button
                    type="submit"
                    onClick={handleSubmitProfile}
                    disabled={submitting}
                    className={`px-8 py-2.5 text-sm font-semibold text-white rounded-full shadow-sm transition-all duration-200 flex items-center gap-2 ${
                      submitting ? "opacity-70 cursor-not-allowed bg-gray-400" : "bg-[#43623D] hover:opacity-90"
                    }`}
                  >
                    {submitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating profile...
                      </>
                    ) : (
                      editTag ? "Save changes" : "Submit Profile"
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Right — Live Preview (desktop only) */}
          <LivePreview profileData={profileData} />
        </div>
    </>
  );

  return (
    <DashboardLayout
      title={editTag ? "Edit Profile" : "Create Profile"}
      subtitle={editTag ? "Update your personal information and preferences" : `Step ${currentTab + 1} of ${tabNames.length}`}
    >
      {formContent}
    </DashboardLayout>
  );
}
