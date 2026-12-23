import React, { useMemo } from "react";

export const CalendarGrid = React.memo(function CalendarGrid({
  currentMonth,
  overAllSlots,
  generateCalendarDays,
  onDateClick,
  selectedDate,
  slotType = "ALL",
}) {
  const todayStr = new Date().toLocaleDateString("en-CA");

  const availableDateSet = useMemo(() => {
    const set = new Set();
    overAllSlots?.forEach((slot) => {
      if (
        slot.status === "AVAILABLE" &&
        (slotType === "ALL"
          ? slot.additionalStatus === "ONLY_DAY_AND_NIGHT"
          : slot.additionalStatus === "ONLY_HOURLY")
      ) {
        set.add(new Date(slot.startTime).toLocaleDateString("en-CA"));
      }
    });
    return set;
  }, [overAllSlots, slotType]);

  const days = useMemo(() => generateCalendarDays(), [generateCalendarDays]);

  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((date, idx) => {
        if (!date) return <div key={idx} className="w-10 h-10" />;

        const dateStr = date.toLocaleDateString("en-CA");
        const isPast = dateStr < todayStr;
        const isToday = dateStr === todayStr;
        const isSelected = dateStr === selectedDate;
        const isAvailable = availableDateSet.has(dateStr);

        return (
          <div
            key={idx}
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-150 relative ${
              isPast
                ? "opacity-30 cursor-not-allowed"
                : isSelected
                ? "bg-gray-900 cursor-pointer"
                : isAvailable
                ? "bg-green-100 hover:bg-green-200 cursor-pointer border border-green-200"
                : "bg-gray-50 hover:bg-gray-100 cursor-pointer border border-gray-100"
            } ${isToday && !isSelected ? "ring-2 ring-gray-900 ring-offset-1" : ""}`}
            onClick={() => !isPast && onDateClick(dateStr)}
          >
            <span className={`text-[13px] font-semibold ${
              isSelected ? "text-white" : isAvailable ? "text-green-700" : isPast ? "text-gray-400" : "text-gray-700"
            }`}>
              {date.getDate()}
            </span>
            {isAvailable && !isSelected && (
              <span className="absolute bottom-1 w-1 h-1 rounded-full bg-green-500" />
            )}
          </div>
        );
      })}
    </div>
  );
});
