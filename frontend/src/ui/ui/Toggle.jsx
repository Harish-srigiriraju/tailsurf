import React, { useState, useEffect } from "react";
import { updateSlotBooking } from "../../services/booking/manageBookings/updateSlotService";
import { scheduleSlots } from "../../services/booking/manageBookings/scheduleSlotsService";
import { toastr } from "../../utils/toastr";
import { getAvailableSlots } from "../../services/booking/checkSlotsService";

export default function Toggle({ slotId, selectedDate, label, onChange, overallDates }) {
  const [isAvailable, setIsAvailable] = useState(false);
  const [overAllSlots, setOverAllSlots] = overallDates;
  const userID = sessionStorage.getItem('userId');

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
      toastr.error("Select a date first");
      return;
    }

    const newStatus = !isAvailable;
    const existingSlot = slotId?.[0];

    try {
      if (existingSlot?.id) {
        await updateSlotBooking(existingSlot.id, {
          additionalStatus: "ONLY_DAY_AND_NIGHT",
          status: newStatus ? "AVAILABLE" : "UNAVAILABLE",
        });
      } else if (newStatus) {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York";
        await scheduleSlots(userID, {
          startTime: `${selectedDate}T00:00:00`,
          endTime: `${selectedDate}T23:59:59`,
          additionalStatus: "ONLY_DAY_AND_NIGHT",
          status: "AVAILABLE",
          timeZone: tz,
          serviceType: null,
          pricingType: null,
          note: null,
          userProfileId: parseInt(userID),
          client: null,
          bookingSource: "manual",
        });
      }

      setIsAvailable(newStatus);
      const slotResponse = await getAvailableSlots(userID);
      setOverAllSlots(slotResponse);

      onChange && onChange(newStatus);
    } catch (err) {
      toastr.error("Couldn't update this date. Please try again.");
      console.error("Error updating slot:", err);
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