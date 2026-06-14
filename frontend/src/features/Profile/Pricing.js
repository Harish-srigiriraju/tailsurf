import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice";
import { sendEmail } from "../../services/sendEmailsService";
import { toastr } from "../../utils/toastr";
import ContactModal from "../../ui/modal/ContactModal";

const PricingCard = ({ pricing, isPro, onContact }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleNavigate = () => {
    dispatch(setSlotTime([]));
    dispatch(setSelectedDate(null));
    sessionStorage.setItem("serviceType", JSON.stringify(pricing));
    navigate("/booking/slot");
  };

  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "Hour" : type;

  return (
    <div
      onClick={isPro ? handleNavigate : () => onContact(pricing)}
      className="bg-white rounded-2xl px-5 py-4 flex items-center justify-between border border-gray-100 cursor-pointer hover:shadow-md hover:scale-[1.01] transition-all"
    >
      <h3 className="text-sm font-semibold text-gray-800 truncate mr-3">{pricing.serviceName}</h3>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-xs font-semibold text-gray-500">
          ${pricing.price} / {formatPrice(pricing.priceType)}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            isPro ? handleNavigate() : onContact(pricing);
          }}
          className="text-[11px] font-bold px-4 py-1.5 rounded-full text-white hover:scale-105 transition-all shadow-sm"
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

  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "Hour" : type;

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
      <section className="px-5 py-12" style={{ background: 'linear-gradient(180deg, #d5c8e8 0%, #e8b4c8 50%, #d5c8e8 100%)' }}>
        <h2 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4">Services</h2>
        <div className="space-y-2.5">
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
