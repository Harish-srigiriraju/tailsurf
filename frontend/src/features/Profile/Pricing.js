import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice";

const PricingCard = ({ pricing }) => {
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
      onClick={handleNavigate}
      className="bg-white rounded-xl px-4 py-3 flex items-center justify-between cursor-pointer hover:shadow-md transition-all border border-white/50"
    >
      <h3 className="text-[#3C2D4D] text-sm font-bold truncate mr-3">{pricing.serviceName}</h3>
      <span className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 border-2 border-[#8859A5] text-[#8859A5] rounded-full hover:bg-gradient-to-r hover:from-[#8859A5] hover:to-[#AA7FFF] hover:text-white hover:border-transparent transition-all">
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
    <section className="bg-gradient-to-r from-[#EFCFCF] to-[#C4A8E0] px-5 py-6">
      <h2 className="text-sm font-bold text-[#3C2D4D] uppercase tracking-wider mb-3">Services & Pricing</h2>
      <div className="space-y-2">
        {serviceCatalog.map((pricing, idx) => (
          <PricingCard key={idx} pricing={pricing} />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
