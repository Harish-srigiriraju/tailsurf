import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setSelectedDate, setSlotTime } from "../../store/slice/bookingSlice";

const PricingCard = ({ pricing }) => {
  const navigate = useNavigate();
  const dispatch= useDispatch()
  const handlNavigate = () =>{
    dispatch(setSlotTime([]))
    dispatch(setSelectedDate(null))
    navigate("/booking/slot")
  }

  return (
    <div className="w-full sm:w-[85%] md:w-[70%] lg:w-[55%] mx-auto bg-white border rounded-2xl shadow-md px-4 sm:px-5 md:px-7 py-4 sm:py-5 md:py-6">
      <h1 className="text-[#3C2D4D] text-lg sm:text-xl md:text-2xl font-bold mb-3 truncate">
        {pricing.serviceName}
      </h1>

        <div
          className="w-max px-3 sm:px-5 py-1.5 text-xs sm:text-sm md:text-base lg:text-lg font-inter font-semibold float-right border-2 border-[#8859A5] rounded-full bg-white text-[#8859A5] shadow transition-all duration-200 transform hover:scale-[1.04] hover:bg-gradient-to-r hover:from-[#8859A5] hover:to-[#AA7FFF] hover:text-white hover:border-transparent focus:outline-none focus:ring-2 focus:ring-[#AA7FFF] cursor-pointer"
          onClick={() => {
            sessionStorage.setItem("serviceType", JSON.stringify(pricing));
            handlNavigate()
          }}
        >
          ${pricing.price} /{" "}
          {pricing.priceType === "THIRTY_MIN" ? "30 min": pricing.priceType === "Hourly" ? "Hour" : pricing.priceType }
        </div>
    </div>
  );
};

const Pricing = () => {
  const profileData = useSelector((state) => state.homeNew?.profileData || {});
  const { serviceCatalog = [] } = profileData;

  return (
    <section className="bg-gradient-to-r w-full from-[#EFCFCF] to-[#C4A8E0] flex flex-col gap-4 sm:gap-5 md:gap-6 py-7 sm:py-10 md:py-14 px-4 sm:px-8 md:px-16 cursor-pointer">
      {serviceCatalog?.map((pricing, idx) => (
        <PricingCard key={idx} pricing={pricing} />
      ))}
    </section>
  );
};

export default Pricing;
