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
    <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[60%] mx-auto bg-white border rounded-3xl shadow-md px-4 sm:px-6 md:px-9 py-6 sm:py-8 md:py-10">
      <h1 className="text-[#3C2D4D] text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
        {pricing.serviceName}
      </h1>

     
        <div
          className="w-max px-4 sm:px-6 py-2 text-sm sm:text-lg md:text-2xl lg:text-3xl font-inter font-semibold float-right border-2 border-[#8859A5] rounded-full bg-white text-[#8859A5] shadow transition-all duration-200 transform hover:scale-[1.04] hover:bg-gradient-to-r hover:from-[#8859A5] hover:to-[#AA7FFF] hover:text-white hover:border-transparent focus:outline-none focus:ring-2 focus:ring-[#AA7FFF]"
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
    <section className="bg-gradient-to-r w-full from-[#EFCFCF] to-[#C4A8E0] flex flex-col gap-6 sm:gap-8 md:gap-10 py-10 sm:py-14 md:py-20 px-4 sm:px-8 md:px-16 cursor-pointer">
      {serviceCatalog?.map((pricing, idx) => (
        <PricingCard key={idx} pricing={pricing} />
      ))}
    </section>
  );
};

export default Pricing;
