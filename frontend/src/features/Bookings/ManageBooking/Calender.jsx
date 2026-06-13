import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const BasicCalendar = ({ onDateSelect = () => {}, defaultSelectedDate = null }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(defaultSelectedDate);

  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize today's time

  const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const startDay = startOfMonth.getDay();
  const totalDays = endOfMonth.getDate();

  const generateCalendar = () => {
    const days = [];
    const totalCells = startDay + totalDays;
    for (let i = 0; i < totalCells; i++) {
      if (i < startDay) {
        days.push(null);
      } else {
        days.push(i - startDay + 1);
      }
    }
    return days;
  };

  const getDateStr = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.toLocaleDateString("en-CA");
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const handleDateClick = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    if (date < today) return; // Prevent past date selection
    const dateStr = getDateStr(day);
    setSelectedDate(dateStr);
    onDateSelect(dateStr);
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => changeMonth(-1)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition">
          <FaChevronLeft className="text-gray-400 text-xs" />
        </button>
        <h2 className="text-[14px] font-semibold text-gray-900">
          {currentDate.toLocaleString("default", { month: "long", year: "numeric" })}
        </h2>
        <button onClick={() => changeMonth(1)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition">
          <FaChevronRight className="text-gray-400 text-xs" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {DAYS.map((day) => (
          <div key={day} className="text-[10px] font-semibold text-gray-400 uppercase py-1">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {generateCalendar().map((day, index) => {
          if (day === null) return <div key={index}></div>;

          const dateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
          const dateStr = getDateStr(day);
          const isSelected = selectedDate === dateStr;
          const isPast = dateObj < today;

          return (
            <button
              key={index}
              onClick={() => handleDateClick(day)}
              disabled={isPast}
              className={`w-9 h-9 rounded-lg text-[12px] font-medium transition-all duration-150
                ${isPast ? "text-gray-300 cursor-not-allowed" :
                  isSelected ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"}`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
