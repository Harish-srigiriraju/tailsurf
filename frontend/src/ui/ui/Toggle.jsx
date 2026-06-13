import React, { useState, useEffect } from "react";
import { updateSlotBooking } from "../../services/booking/manageBookings/updateSlotService";
import { toastr } from "../../utils/toastr";
import { getAvailableSlots } from "../../services/booking/checkSlotsService";

export default function Toggle({ slotId, selectedDate, label, onChange, overallDates }) {
  // Local state for toggle status
  const [isAvailable, setIsAvailable] = useState(false);
  const [overAllSlots, setOverAllSlots] = overallDates;
  const userID = sessionStorage.getItem('userId');

  // Initialize toggle from slotId status and additionalStatus
  useEffect(() => {
    if (
      slotId?.[0]?.status === "AVAILABLE" &&
      slotId?.[0]?.additionalStatus === "ONLY_DAY_AND_NIGHT"
    ) {
      setIsAvailable(true);
    } else {
      setIsAvailable(false);
    }
  }, [slotId]);

  const handleToggle = async () => {
    if (!selectedDate) {
      toastr.error("Please select a Date");
      return;
    }

    const newStatus = !isAvailable;

    try {
      await updateSlotBooking(slotId?.[0]?.id, {
        additionalStatus: "ONLY_DAY_AND_NIGHT",
        status: newStatus ? "AVAILABLE" : "UNAVAILABLE",
      });

      setIsAvailable(newStatus);
      const slotResponse = await getAvailableSlots(userID);
      setOverAllSlots(slotResponse);

      onChange && onChange(newStatus);
    } catch (err) {
      toastr.error("Failed to update slot status");
      console.error("Error updating slot status:", err);
    }
  };

  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <div className="relative">
        <input
          type="checkbox"
          checked={isAvailable}
          onChange={handleToggle}
          className="sr-only"
        />
        <div
          className={`w-11 h-6 rounded-full transition-colors duration-300 ${
            isAvailable ? "bg-[#43623D]" : "bg-gray-300"
          }`}
        />
        <div
          className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
            isAvailable ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </div>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  );
}