import React, { useState } from "react";
import { TbWorld } from "react-icons/tb";
import Breadcrumb from "../../../components/BreadCrumb";
import { useDispatch } from "react-redux";
import { setTimeZone } from "../../../store/slice/bookingSlice";

const Header = () => {
  const dispatch = useDispatch();

  const usCanadaTimezones = {
    "(UTC-05:00) Eastern Time (US & Canada)": "America/New_York",

        "(UTC-07:00) Mountain Time (US & Canada)": "America/Denver",
    "(UTC-10:00) Hawaii": "Pacific/Honolulu",
    "(UTC-09:00) Alaska": "America/Anchorage",
    "(UTC-08:00) Pacific Time (US & Canada)": "America/Los_Angeles",

    "(UTC-06:00) Central Time (US & Canada)": "America/Chicago",
    "(UTC-04:00) Atlantic Time (Puerto Rico)": "America/Puerto_Rico",

  };

  const timezoneEntries = Object.entries(usCanadaTimezones); // [ [label, value], ... ]
  const [selectedTimezone, setSelectedTimezone] = useState(timezoneEntries[0][1]);

  const handleChange = (e) => {
    const newTimezone = e.target.value;
    setSelectedTimezone(newTimezone);
    dispatch(setTimeZone(newTimezone)); 
  };

  return (
    <div className="flex items-center justify-between mb-6 px-10 py-7 bg-white rounded shadow-sm">
      <div>
        <h2 className="text-[15px] font-semibold text-gray-900">
          Manage Your Availability
        </h2>
        <Breadcrumb />
      </div>

      <div className="relative cursor-pointer">
        <select
          value={selectedTimezone}
          onChange={handleChange}
          className="border cursor-pointer border-gray-200 rounded pl-10 pr-3 py-4 text-gray-700 text-sm focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20"
        >
          {timezoneEntries.map(([label, value]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <TbWorld className="absolute cursor-pointer top-1/2 left-3 transform -translate-y-1/2 text-[13px] z-50 pr-3" />
      </div>
    </div>
  );
};

export default Header;
