import React, { useState } from "react";
import { TbWorld } from "react-icons/tb";
import Breadcrumb from "../../../components/BreadCrumb";
import { useDispatch } from "react-redux";
import { setTimeZone } from "../../../store/slice/bookingSlice";

const Header = () => {
  const dispatch = useDispatch();

  const usCanadaTimezones = {
    "(UTC-04:00) Atlantic Time (Puerto Rico)": "America/Puerto_Rico",
    "(UTC-05:00) Eastern Time (US & Canada)": "America/New_York",
    "(UTC-06:00) Central Time (US & Canada)": "America/Chicago",
    "(UTC-07:00) Mountain Time (US & Canada)": "America/Denver",
    "(UTC-08:00) Pacific Time (US & Canada)": "America/Los_Angeles",
    "(UTC-09:00) Alaska": "America/Anchorage",
    "(UTC-10:00) Hawaii": "Pacific/Honolulu",
  };

  const timezoneEntries = Object.entries(usCanadaTimezones);

  const detectTimezone = () => {
    const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const match = timezoneEntries.find(([, value]) => value === userTz);
    return match ? match[1] : "America/New_York";
  };

  const [selectedTimezone, setSelectedTimezone] = useState(() => {
    const detected = detectTimezone();
    dispatch(setTimeZone(detected));
    return detected;
  });

  const handleChange = (e) => {
    const newTimezone = e.target.value;
    setSelectedTimezone(newTimezone);
    dispatch(setTimeZone(newTimezone));
  };

  return (
    <div className="flex items-center justify-between mb-6 px-5 sm:px-10 py-5 sm:py-7 bg-white rounded-2xl shadow-sm">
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
          className="border cursor-pointer border-gray-200 rounded-xl pl-10 pr-9 py-3 text-gray-700 text-sm focus:outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 appearance-none bg-white"
        >
          {timezoneEntries.map(([label, value]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <TbWorld className="absolute cursor-pointer top-1/2 left-3 transform -translate-y-1/2 text-[13px] z-50 pr-3" />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </div>
    </div>
  );
};

export default Header;
