import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice";

const PricingCard = ({ pricing, idx }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleNavigate = () => {
    dispatch(setSlotTime([]));
    dispatch(setSelectedDate(null));
    sessionStorage.setItem("serviceType", JSON.stringify(pricing));
    navigate("/booking/slot");
  };

  const formatPrice = (type) => type === "THIRTY_MIN" ? "30 min" : type === "Hourly" ? "Hour" : type;

  const cardColors = [
    { bg: "bg-white", accent: "#8859A5" },
    { bg: "bg-[#f8f4ff]", accent: "#7c4dbd" },
    { bg: "bg-white", accent: "#9c6bc4" },
    { bg: "bg-[#f8f4ff]", accent: "#6a3fa0" },
    { bg: "bg-white", accent: "#8859A5" },
  ];
  const c = cardColors[idx % cardColors.length];

  return (
    <div
      onClick={handleNavigate}
      className={`${c.bg} rounded-2xl px-5 py-4 flex items-center justify-between cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-200 border border-purple-100`}
    >
      <div className="min-w-0 flex-1 mr-3">
        <h3 className="text-sm font-bold text-[#3C2D4D] truncate">{pricing.serviceName}</h3>
      </div>
      <span
        className="flex-shrink-0 text-xs font-bold px-4 py-2 rounded-full text-white shadow-sm"
        style={{ background: c.accent }}
      >
        ${pricing.price} / {formatPrice(pricing.priceType)}
      </span>
    </div>
  );
};

const Pricing = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { serviceCatalog = [] } = profileData;

  if (!serviceCatalog || serviceCatalog.length === 0) return null;

  return (
    <section className="bg-[#ede8f5] px-5 py-6">
      <h2 className="text-xs font-bold text-[#7c4dbd] uppercase tracking-widest mb-4">Services & Pricing</h2>
      <div className="space-y-2.5">
        {serviceCatalog.map((pricing, idx) => (
          <PricingCard key={idx} pricing={pricing} idx={idx} />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
