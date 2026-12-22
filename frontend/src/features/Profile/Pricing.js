import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import ContactModal from "../../ui/modal/ContactModal";

const SERVICE_ICONS = {
  "dog walking": "🐕",
  "pet sitting": "🐾",
  "pet boarding": "🏠",
  "dog boarding": "🏠",
  "drop-in visits": "🏡",
  "drop in visits": "🏡",
  "pet taxi": "🚗",
  "house sitting": "🏡",
  "overnight stay": "🌙",
  "overnight house stay": "🌙",
  "house + pet sitting": "🏠",
  "grooming": "✂️",
  "dog grooming": "✂️",
  "cat sitting": "🐱",
  "training": "🎾",
  "dog training": "🎾",
};

const getServiceIcon = (name) => {
  const lower = name?.toLowerCase() || "";
  for (const [key, icon] of Object.entries(SERVICE_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "🐾";
};

const PricingCard = ({ pricing, isPro, onContact }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleNavigate = () => {
    dispatch(setSlotTime([]));
    dispatch(setSelectedDate(null));
    sessionStorage.setItem("serviceType", JSON.stringify(pricing));
    navigate("/booking/slot");
  };

  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "hour" : type === "Day" ? "day" : type === "Night" ? "night" : type;

  return (
    <div
      onClick={isPro ? handleNavigate : () => onContact(pricing)}
      className="bg-white rounded-2xl px-5 py-5 border border-gray-100 cursor-pointer hover:shadow-md hover:scale-[1.01] transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getServiceIcon(pricing.serviceName)}</span>
          <div>
          <h3 className="text-base font-bold text-gray-900">{pricing.serviceName}</h3>
          <p className="text-sm text-gray-500 mt-0.5">${pricing.price} / {formatPrice(pricing.priceType)}</p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            isPro ? handleNavigate() : onContact(pricing);
          }}
          className="text-xs font-bold px-5 py-2 rounded-full text-white hover:scale-105 transition-all shadow-sm flex-shrink-0"
          style={{ background: isPro ? '#3B5AE6' : '#E8945A' }}
        >
          {isPro ? "Request" : "Contact"}
        </button>
      </div>
    </div>
  );
};

const Pricing = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { serviceCatalog = [] } = profileData;
  const [contactOpen, setContactOpen] = useState(false);
  const [contactFormData, setContactFormData] = useState(null);
  const [messageSent, setMessageSent] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const plan = profileData?.planType || sessionStorage.getItem("plan") || "";
  const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding" || profileData?.isFoundingSitter;

  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "hour" : type === "Day" ? "day" : type === "Night" ? "night" : type;

  const handleContactForService = (pricing) => {
    setSelectedService(pricing);
    setMessageSent(false);
    setContactOpen(true);
  };

  const handleSendEmail = async () => {
    try {
      const message = contactFormData?.message || "";
      const response = await sendEmail(profileData.id, {
        name: contactFormData.name,
        email: contactFormData.email,
        message: message,
      });
      toastr.success(response);
      setMessageSent(true);
      setTimeout(() => setContactOpen(false), 3000);
    } catch (err) {
      toastr.error("Something went wrong");
    }
  };

  if (!serviceCatalog || serviceCatalog.length === 0) return null;

  const defaultMessage = selectedService
    ? `Hi! I'm interested in your ${selectedService.serviceName} service ($${selectedService.price}/${formatPrice(selectedService.priceType)}). Are you available?`
    : "";

  return (
    <>
      <section className="px-5 py-16" style={{ background: 'linear-gradient(180deg, #d5c8e8 0%, #e8b4c8 50%, #d5c8e8 100%)' }}>
        <h2 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4">Services</h2>
        <div className="space-y-4">
          {serviceCatalog.map((pricing, idx) => (
            <PricingCard key={idx} pricing={pricing} isPro={isPro} onContact={handleContactForService} />
          ))}
        </div>
      </section>

      {contactOpen && (
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          adminName={profileData?.firstName}
          handleSend={handleSendEmail}
          formValues={(val) => setContactFormData(val)}
          success={messageSent}
          defaultMessage={defaultMessage}
        />
      )}
    </>
  );
};

export default Pricing;
