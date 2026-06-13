 

import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";

 
 const SettingsCard = ({ icon, title, description, to }) => {
 
  const Icon = Icons[icon] ? Icons[icon] : Icons.HelpCircle;

  return (
    <Link
      to={to}
      className="box-border flex flex-col items-center p-5 bg-white rounded-xl border border-gray-200 w-[30%] max-md:mb-5 max-md:w-4/5 max-sm:p-4 max-sm:w-full no-underline"
    >
      <Icon
        className="mb-5 h-[70px] w-[70px] text-gray-900 text-[13px] rounded-full p-4 bg-gray-50 transition-all duration-300 hover:bg-gray-800 hover:text-white hover:scale-105 hover:shadow-sm shadow-sm"
      />
      <h2 className="mb-2.5 text-[15px] font-bold text-[#2C2C2E] ">
        {title}
      </h2>
      <p className="text-[13px] text-center text-gray-400  ">
        {description}
      </p>
    </Link>
  );
};

export default SettingsCard
 