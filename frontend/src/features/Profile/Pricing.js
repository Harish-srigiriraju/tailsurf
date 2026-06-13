import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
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
      className="bg-white p-[20px] w-full lg:w-[600px] rounded-[30px] text-[#655CBC] mx-auto flex flex-col drop-shadow-xl mb-3 lg:pl-10 lg:pr-10 cursor-pointer hover:scale-[1.02] transition-all duration-200"
    >
      <div className="flex justify-between items-center">
        <span className="text-[18px] md:text-[24px] font-semibold">{pricing.serviceName}</span>
        <button className="font-semibold border-[2px] md:border-[3px] border-[#655CBC] rounded-full text-[#655CBC] text-[14px] md:text-[18px] py-[6px] px-[16px] hover:bg-gradient-to-r hover:from-[#655CBC] hover:to-[#AA7FFF] hover:text-white hover:border-transparent transition-all duration-200">
          ${pricing.price} / {formatPrice(pricing.priceType)}
        </button>
      </div>
    </div>
  );
};

const Pricing = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { serviceCatalog = [] } = profileData;

  if (!serviceCatalog || serviceCatalog.length === 0) return null;

  return (
    <div className="bg-gradient-to-r w-full from-[#e8f0e6] to-[#d4e8cf] flex flex-col gap-[25px] py-[30px] md:py-[80px] px-[40px]">
      <h2 className="text-[#655CBC] text-lg sm:text-xl md:text-2xl font-bold mb-3 text-center">
        Services & Pricing
      </h2>
      {serviceCatalog.map((pricing, idx) => (
        <PricingCard key={idx} pricing={pricing} />
      ))}
    </div>
  );
};

export default Pricing;
