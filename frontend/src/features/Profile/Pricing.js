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
      className="bg-white rounded-2xl px-5 py-4 flex items-center justify-between cursor-pointer hover:shadow-md hover:scale-[1.01] transition-all border border-gray-100"
    >
      <h3 className="text-sm font-semibold text-gray-800 truncate mr-3">{pricing.serviceName}</h3>
      <span className="flex-shrink-0 text-xs font-bold px-4 py-1.5 rounded-full text-white" style={{ background: '#E8945A' }}>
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
    <section className="bg-[#E8945A] px-6 py-10 min-h-[320px]">
      <h2 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Services</h2>
      <div className="space-y-3">
        {serviceCatalog.map((pricing, idx) => (
          <PricingCard key={idx} pricing={pricing} />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
