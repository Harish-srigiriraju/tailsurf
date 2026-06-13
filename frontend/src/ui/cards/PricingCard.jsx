import { Link } from "react-router-dom";

const PricingCard = ({
  title,
  bgColor,
  features,
  price,
  buttonText,
  redirectPath,
  badge,
}) => {
  return (
    <div className="flex flex-col w-full sm:w-[350px] md:w-[600px] relative">
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#655CBC] text-white text-sm font-semibold px-5 py-1.5 rounded-full shadow-sm z-10">
          {badge}
        </div>
      )}
      <div className={`flex ${bgColor} rounded-t-[25px]`}>
        <span className="text-white font-semibold text-[36px] sm:text-[48px] px-6 py-6">
          {title}
        </span>
      </div>
      <div className="flex flex-col p-8 sm:p-10 shadow-2xl rounded-b-[25px] bg-white">
        <div className="flex flex-col gap-10 pb-10">
          {features.map((feature, idx) => (
            <div key={idx}>
              <span className="text-[16px] sm:text-[20px] text-gray-700">
                {feature}
              </span>
              <div className="w-full h-[1px] bg-[#b1b8c3] mt-3" />
            </div>
          ))}
        </div>
        <div className="pb-4">
          <span className="font-semibold text-[32px] sm:text-[48px] text-gray-700">
            ${price} USD /
          </span>
          <span className="pl-3 text-[16px] sm:text-[20px] text-gray-700">
            month
          </span>
        </div>
        <Link to={redirectPath}>
          <button className="mt-4 text-[18px] sm:text-[22px] font-inter font-semibold rounded-full px-6 py-2 bg-[#43623D] text-white shadow-sm transition-all duration-200 transform hover:scale-[1.05] hover:bg-[#375331] focus:outline-none focus:ring-2 focus:ring-[#43623D]">
            {buttonText}
          </button>
        </Link>
      </div>
    </div>
  );
};

export default PricingCard;
