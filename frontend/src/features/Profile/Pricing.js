import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice";

const PricingCard = ({ pricing, isPro }) => {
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
      onClick={isPro ? handleNavigate : undefined}
      className={`bg-white rounded-2xl px-5 py-4 flex items-center justify-between border border-gray-100 transition-all ${isPro ? "cursor-pointer hover:shadow-md hover:scale-[1.01]" : ""}`}
    >
      <h3 className="text-sm font-semibold text-gray-800 truncate mr-3">{pricing.serviceName}</h3>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-xs font-bold px-4 py-1.5 rounded-full text-white" style={{ background: '#E8945A' }}>
          ${pricing.price} / {formatPrice(pricing.priceType)}
        </span>
        {isPro && (
          <button
            onClick={handleNavigate}
            className="text-[11px] font-bold px-4 py-1.5 rounded-full bg-[#C8F169] text-[#2a3e26] hover:scale-105 transition-all shadow-sm"
          >
            Request
          </button>
        )}
      </div>
    </div>
  );
};

const Pricing = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { serviceCatalog = [] } = profileData;

  const plan = profileData?.planType || sessionStorage.getItem("plan") || "";
  const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding" || profileData?.isFoundingSitter;

  if (!serviceCatalog || serviceCatalog.length === 0) return null;

  return (
    <section className="px-5 py-8" style={{ background: 'linear-gradient(180deg, #d5c8e8 0%, #e8b4c8 50%, #d5c8e8 100%)' }}>
      <h2 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-4">Services</h2>
      <div className="space-y-2.5">
        {serviceCatalog.map((pricing, idx) => (
          <PricingCard key={idx} pricing={pricing} isPro={isPro} />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
