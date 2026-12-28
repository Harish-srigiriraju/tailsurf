import React, { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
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
const LivePreview = React.memo(({ profileData }) => {
  const editData = useSelector((state) => state.profile?.updateNewData);
  const services = useMemo(() => profileData?.services?.length > 0 ? profileData.services : (editData?.serviceCatalog || []), [profileData?.services, editData?.serviceCatalog]);
  const testimonials = useMemo(() => profileData?.testimonials?.length > 0 ? profileData.testimonials : (editData?.testimonials || []), [profileData?.testimonials, editData?.testimonials]);
  const social = useMemo(() => profileData?.socialMediaUrls || editData?.socialMediaUrls || {}, [profileData?.socialMediaUrls, editData?.socialMediaUrls]);
  const photos = useMemo(() => profileData?.photoGallery?.length > 0 ? profileData.photoGallery : (editData?.photoGallery || []), [profileData?.photoGallery, editData?.photoGallery]);
  const extractedPhotos = useSelector((state) => state.profile.extractedPhotoes) || [];
  const profilePicKey = useSelector((state) => state.form.profilePic);
  const [profilePicUrl, setProfilePicUrl] = useState(null);
  const [galleryUrls, setGalleryUrls] = useState([]);

  useEffect(() => {
    const fetchPic = async () => {
      if (!profilePicKey) return;
      try {
        const { fetchImgs } = await import("../../services/userProfileService");
        const url = await fetchImgs(profilePicKey);
        if (url) setProfilePicUrl(url);
      } catch (e) {}
    };
    fetchPic();
  }, [profilePicKey]);

  useEffect(() => {
    const fetchGallery = async () => {
      if (!photos.length && !extractedPhotos.length) return;
      if (extractedPhotos.length > 0) { setGalleryUrls(extractedPhotos); return; }
      try {
        const { fetchImgs } = await import("../../services/userProfileService");
        const urls = await Promise.all(photos.map((key) => fetchImgs(key).catch(() => null)));
        setGalleryUrls(urls.filter(Boolean));
      } catch (e) {}
    };
    fetchGallery();
  }, [photos, extractedPhotos]);

  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "hour" : type === "Day" ? "day" : type === "Night" ? "night" : type;

  return (
    <div className="hidden xl:block w-[320px] flex-shrink-0 ml-auto -mt-20">
      <div className="sticky top-2 flex flex-col items-center">
        <p className="text-[13px] text-gray-900 font-bold mb-2">Live Preview</p>
        <div className="flex items-center gap-2 mb-3 bg-white rounded-xl px-4 py-2.5 border border-gray-200 shadow-sm">
          <span className="text-[12px] text-gray-700 font-mono truncate flex-1">
            tailsurf.com/{profileData?.userName || profileData?.firstName?.toLowerCase() || "username"}
          </span>
          <a
            href={`/profile/${profileData?.userName || profileData?.firstName?.toLowerCase() || "username"}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-gray-900 text-white text-[11px] font-semibold rounded-lg hover:bg-gray-800 transition flex-shrink-0"
          >
            View
          </a>
        </div>
        {/* Phone frame — matches actual profile page style */}
        <div className="mx-auto w-[280px] rounded-[36px] border-[6px] border-gray-800 overflow-hidden shadow-2xl" style={{ height: 560 }}>
          <div className="overflow-y-auto h-full" style={{ background: '#655CBC', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <div className="p-2 pt-3">
              <div className="rounded-2xl overflow-hidden" style={{ background: '#d4f59f' }}>

                {/* Contact section */}
                <div className="mx-2 mt-2 rounded-xl overflow-hidden bg-white" style={{ border: '1px solid #3a4a2a', boxShadow: '2px 2px 0px #3a4a2a' }}>
                  <div className="px-3 pt-4 pb-3 text-center">
                    {profilePicUrl ? (
                      <div className="w-14 h-14 rounded-full overflow-hidden mx-auto" style={{ boxShadow: '0 0 0 2px #655CBC' }}>
                        <img src={profilePicUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-xl mx-auto" style={{ boxShadow: '0 0 0 2px #655CBC' }}>🐾</div>
                    )}
                    <h3 className="text-[10px] font-bold text-gray-900 mt-2 truncate">{profileData?.firstName || "Your"} {profileData?.lastName || "Name"}</h3>
                    {profileData?.city && <p className="text-[7px] text-gray-500 mt-0.5">{profileData.city}, {profileData.state}</p>}
                    {(social.instagram || social.facebook || social.tiktok) && (
                      <div className="flex justify-center gap-2 mt-1.5">
                        {social.instagram && <span className="text-gray-800 text-[8px]">◎</span>}
                        {social.tiktok && <span className="text-gray-800 text-[8px]">♪</span>}
                        {social.facebook && <span className="text-gray-800 text-[8px]">f</span>}
                      </div>
                    )}
                    {profileData?.bio && (
                      <p className="text-[6px] text-gray-600 leading-relaxed mt-2" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{profileData.bio}</p>
                    )}
                    <div className="w-full py-1.5 mt-2 text-[7px] font-bold rounded-xl text-white text-center" style={{ background: '#655CBC' }}>Contact {profileData?.firstName || "Sitter"}</div>
                  </div>
                </div>

                {/* Services */}
                {services.length > 0 && (
                  <div className="mx-2 mt-1.5 rounded-xl overflow-hidden bg-white" style={{ border: '1px solid #3a4a2a', boxShadow: '2px 2px 0px #3a4a2a' }}>
                    <div className="px-2.5 py-2.5">
                      <p className="text-[6px] text-gray-800 font-bold uppercase tracking-wider mb-1.5">Services</p>
                      {services.slice(0, 5).map((s, i) => (
                        <div key={i} className="bg-gray-50 rounded-lg px-2 py-1.5 mb-1 last:mb-0 flex items-center justify-between gap-1 overflow-hidden">
                          <div className="flex items-center gap-1 min-w-0 flex-1">
                            <span className="text-[9px] flex-shrink-0">{s.serviceName?.toLowerCase().includes('walk') ? '🐕' : s.serviceName?.toLowerCase().includes('board') ? '🏠' : s.serviceName?.toLowerCase().includes('overnight') ? '🌙' : s.serviceName?.toLowerCase().includes('drop') ? '🏡' : s.serviceName?.toLowerCase().includes('groom') ? '✂️' : '🐾'}</span>
                            <div className="min-w-0">
                              <span className="text-[7px] font-bold text-gray-900 block truncate">{s.serviceName}</span>
                              <span className="text-[5px] text-gray-500">${s.price} / {formatPrice(s.priceType)}</span>
                            </div>
                          </div>
                          <span className="text-[5px] font-bold px-1.5 py-0.5 rounded-full text-white flex-shrink-0" style={{ background: '#655CBC' }}>Request</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Testimonials */}
                {testimonials.filter(t => t?.testimonial?.trim()).length > 0 && (
                  <div className="mx-2 mt-1.5 rounded-xl overflow-hidden bg-white" style={{ border: '1px solid #3a4a2a', boxShadow: '2px 2px 0px #3a4a2a' }}>
                    <div className="px-2.5 py-2.5">
                      <p className="text-[6px] text-gray-800 font-bold uppercase tracking-wider mb-1.5">Testimonials</p>
                      {testimonials.filter(t => t?.testimonial?.trim()).slice(0, 3).map((t, i) => (
                        <div key={i} className="bg-gray-50 rounded-lg px-2 py-1.5 mb-1 last:mb-0">
                          <div className="flex gap-0.5 mb-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-[5px] text-amber-400">★</span>)}</div>
                          <p className="text-[5px] text-gray-700 leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>"{t.testimonial}"</p>
                          <p className="text-[5px] font-bold text-gray-800 mt-0.5">{t.customerName}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Gallery */}
                {galleryUrls.length > 0 && (
                  <div className="mx-2 mt-1.5 rounded-xl overflow-hidden bg-white" style={{ border: '1px solid #3a4a2a', boxShadow: '2px 2px 0px #3a4a2a' }}>
                    <div className="px-2.5 py-2.5">
                      <p className="text-[6px] text-gray-800 uppercase font-bold tracking-wider mb-1.5">Gallery</p>
                      <div className="grid grid-cols-4 gap-1">
                        {galleryUrls.slice(0, 8).map((url, i) => (
                          <div key={i} className="rounded-md overflow-hidden">
                            <img src={url} alt="" className="w-full h-10 object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer */}
                <div className="px-3 py-3 text-center">
                  <p className="text-[5px] text-gray-600">Self-published using Tailsurf</p>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
});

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

  const profileData = useSelector((state) => state.form, shallowEqual);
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
        if (!userID) { navigate("/register"); return; }
        try {
          const userDetails = await getuserProfileDetails(userID);
          dispatch(setUpdateNewData(userDetails));
          dispatch(setProfilePic(userDetails.profilePhoto));
        } catch (err) {
          toastr.error("Failed to load profile. Please log in again.");
          sessionStorage.clear();
          navigate("/register");
        }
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
        <div className="overflow-x-auto mb-6 w-fit">
          <div className="flex items-center gap-1 px-1 py-1 bg-white border border-gray-200 rounded-full">
            {tabNames.map((name, idx) => (
              <button
                key={idx}
                className={`px-4 sm:px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap
                  ${currentTab === idx
                    ? "bg-gray-900 text-white shadow-sm"
                    : currentTab > idx
                    ? "text-gray-900 bg-gray-100"
                    : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}
                `}
                onClick={() => {
                  if (editTag) {
                    setCurrentTab(idx);
                  } else if (idx <= currentTab || idx === currentTab + 1) {
                    if (idx > currentTab) {
                      const form = document.querySelector("form");
                      const errors = validateTabFields(currentTab, profileData);
                      if (form && form.checkValidity() && errors.length === 0) {
                        setCurrentTab(idx);
                      } else {
                        if (form) form.reportValidity();
                        errors.forEach((err) => toastr.error(err));
                      }
                    } else {
                      setCurrentTab(idx);
                    }
                  }
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Main content: form + preview */}
        <div className="flex gap-5">
          {/* Left — Form */}
          <div className="flex-1 min-w-0 max-w-2xl">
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
                    disabled={editTag && submitting}
                    className={`px-8 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 flex items-center gap-2 ${
                      editTag && submitting
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-[#43623D] text-white hover:opacity-90 hover:shadow-sm"
                    }`}
                  >
                    {editTag && submitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving...
                      </>
                    ) : editTag ? "Save changes" : "Next"}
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
