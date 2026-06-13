import React from "react";
import { HeroLogo } from "../../../ui/ui/HeroLogo";
import Breadcrumb from "../../../components/BreadCrumb";

const Header = () => {
  return (
    
    <div className=" flex items-start gap-10 px-5 py-7 ">
      <div className="space-y-5">
      {/* <HeroLogo /> */}

      <Breadcrumb/>
    </div>
      {/* <h2 className="text-[#111111] text-[14px] font-semibold  border-l-4 pl-5">
        Pet Sitter Dashboard
      </h2> */}
    </div>
  );
};

export default Header;
