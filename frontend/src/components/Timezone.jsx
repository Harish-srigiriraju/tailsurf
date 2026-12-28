import React, { useState } from "react";
import {
  formatInTimeZone,
  fromZonedTime,
} from "date-fns-tz";

const US_TIMEZONES = [
  { label: "(UTC-10:00) Hawaii", value: "Pacific/Honolulu" },
  { label: "(UTC-09:00) Alaska", value: "America/Anchorage" },
  { label: "(UTC-08:00) Pacific Time (US & Canada)", value: "America/Los_Angeles" },
  { label: "(UTC-07:00) Mountain Time (US & Canada)", value: "America/Denver" },
  { label: "(UTC-06:00) Central Time (US & Canada)", value: "America/Chicago" },
  { label: "(UTC-05:00) Eastern Time (US & Canada)", value: "America/New_York" },
  { label: "(UTC-04:00) Atlantic Time (Puerto Rico)", value: "America/Puerto_Rico" },
  { label: "(UTC-11:00) Samoa Time", value: "Pacific/Pago_Pago" },
  { label: "(UTC+10:00) Chamorro Time", value: "Pacific/Guam" }
];

export default function TimezoneScheduler() {
  const [selectedTimezone, setSelectedTimezone] = useState(US_TIMEZONES[0].value);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const getZonedBaseDate = () => {
    if (!selectedDate || !selectedTime) return null;
    const timeString = `${selectedDate}T${selectedTime}:00`; // e.g., "2025-06-12T14:30:00"
    return fromZonedTime(timeString, selectedTimezone);
  };

  const renderConvertedTimes = () => {
    const zonedBase = getZonedBaseDate();
    if (!zonedBase) {
      return <p className="text-red-500">Please select both date and time.</p>;
    }

    return US_TIMEZONES.map((tz) => {
      const convertedTime = formatInTimeZone(zonedBase, tz.value, "yyyy-MM-dd hh:mm aaaa");
      return (
        <div key={tz.value} className="border-b py-2">
          <strong>{tz.label}</strong>: {convertedTime}
        </div>
      );
    });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-4 font-sans">
      <h2 className="text-2xl font-bold">🕒 Timezone Converter</h2>

      <div className="space-y-2">
        <label className="block font-medium">
          Select Timezone:
          <select
            value={selectedTimezone}
            onChange={(e) => setSelectedTimezone(e.target.value)}
            className="block w-full mt-1 p-2 pr-9 border rounded-xl appearance-none cursor-pointer bg-white"
          >
            {US_TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block font-medium">
          Select Date:
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="block w-full mt-1 p-2 border rounded"
          />
        </label>

        <label className="block font-medium">
          Select Time:
          <input
            type="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="block w-full mt-1 p-2 border rounded"
          />
        </label>
      </div>

      <div className="pt-6">
        <h3 className="text-xl font-semibold mb-2">⏱️ Converted Times Across US Timezones:</h3>
        <div className="bg-gray-50 p-4 rounded shadow">
          {renderConvertedTimes()}
        </div>
      </div>
    </div>
  );
}
