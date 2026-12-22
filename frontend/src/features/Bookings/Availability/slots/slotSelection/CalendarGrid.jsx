import React, { useMemo } from "react";

export const CalendarGrid = React.memo(function CalendarGrid({
  currentMonth,
  overAllSlots,
  generateCalendarDays,
  onDateClick,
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
    <div className="grid grid-cols-7 gap-4">
      {days.map((date, idx) => {
        if (!date) return <div key={idx} />;

        const dateStr = date.toLocaleDateString("en-CA");
        const isPast = dateStr < todayStr;
        const isAvailable = availableDateSet.has(dateStr);

        const textColor = isAvailable
          ? slotType === "ONLY_HOURLY"
            ? "text-blue-600"
            : "text-green-600"
          : "text-red-600";

        const borderColor = isAvailable
          ? slotType === "ONLY_HOURLY"
            ? "border-blue-600"
            : "border-green-600"
          : "border-gray-200";

        return (
          <div
            key={idx}
            className={`w-10 h-10 flex items-center justify-center hover:bg-[#e0dada8a] border rounded ${
              isPast
                ? "bg-gray-100 cursor-not-allowed opacity-40"
                : "cursor-pointer"
            } ${borderColor}`}
            onClick={() => !isPast && onDateClick(dateStr)}
          >
            <span className={`text-[13px] font-semibold ${textColor}`}>
              {date.getDate()}
            </span>
          </div>
        );
      })}
    </div>
  );
});
