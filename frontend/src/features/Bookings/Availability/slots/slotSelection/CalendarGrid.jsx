export function CalendarGrid({
  currentMonth,
  overAllSlots,
  generateCalendarDays,
  onDateClick,
  slotType = "ALL",
}) {
  const getLocalDateString = (date) =>
    new Date(date).toLocaleDateString("en-CA");

  const todayStr = getLocalDateString(new Date());

  return (
    <div className="grid grid-cols-7 gap-4">
      {generateCalendarDays().map((date, idx) => {
        if (!date) return <div key={idx} />;

        const dateStr = getLocalDateString(date);
        const isPast = new Date(dateStr) < new Date(todayStr);

        // Determine availability dynamically
        const isAvailable = overAllSlots?.some((slot) => {
          const slotDate = getLocalDateString(new Date(slot.startTime));
          return (
            slotDate === dateStr &&
            slot.status === "AVAILABLE" &&
            (slotType === "ALL"
              ? slot.additionalStatus === "ONLY_DAY_AND_NIGHT"
              : slot.additionalStatus === "ONLY_HOURLY")
          );
        });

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
}
