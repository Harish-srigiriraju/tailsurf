import React, {useState, useEffect, useMemo} from 'react'
import { useDispatch } from 'react-redux';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const CustomCalendar = ({ onDateSelect=[], availableDatesData=[],isSpecial=true, onContact }) => {

  const [currentDate, setCurrentDate] = useState(new Date());
  const [availableDates, setAvailableDates] = useState(new Set());
  const [priceType, setPriceType] = useState('')
  const [selectedDate, setSelectedDate] = useState(null);
  const [nextAvailable, setNextAvailable] = useState(null);

  const dispatch = useDispatch()
  const serviceDetails = sessionStorage.getItem('serviceType');

  useEffect(()=>{
    if(serviceDetails) {
      try { setPriceType(JSON.parse(serviceDetails)); } catch (e) {}
    }
  },[serviceDetails])

  useEffect(() => {
    const dates = new Set();
    availableDatesData.forEach((slot) => {
      if (slot.status === "AVAILABLE"&&['Day','Night'].includes(priceType?.priceType)&& slot.additionalStatus === "ONLY_DAY_AND_NIGHT") {
        const localDate = new Date(slot.startTime).toLocaleDateString("en-CA");
        dates.add(localDate);
      }
      if (slot.status === "AVAILABLE"&&['THIRTY_MIN','Hourly'].includes(priceType?.priceType)&& slot.additionalStatus === "ONLY_HOURLY") {
        const localDate = new Date(slot.startTime).toLocaleDateString("en-CA");
        dates.add(localDate);
      }
    })
    setAvailableDates(dates);

    // Find next available date from today
    const today = new Date().toLocaleDateString("en-CA");
    const sorted = [...dates].filter(d => d >= today).sort();
    setNextAvailable(sorted.length > 0 ? sorted[0] : null);
  }, [availableDatesData, priceType]);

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
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1);
    const now = new Date();
    if (direction < 0 && newDate.getFullYear() === now.getFullYear() && newDate.getMonth() < now.getMonth()) return;
    const maxMonth = new Date(now.getFullYear(), now.getMonth() + 6, 1);
    if (direction > 0 && newDate >= maxMonth) return;
    setCurrentDate(newDate);
  };

  const handleClick = (dateStr) => {
    setSelectedDate(dateStr);
    onDateSelect(dateStr);
  };

  const today = useMemo(() => new Date().toLocaleDateString("en-CA"), []);
  const calendarDays = useMemo(() => generateCalendar(), [currentDate]);
  const isPast = (dateStr) => dateStr < today;

  const formatNextDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T12:00:00");
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* No availability banners — shown ABOVE the calendar for visibility */}
      {!nextAvailable && availableDatesData.length > 0 && (
        <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-center">
          <p className="text-xs font-semibold text-amber-800">No available dates for this service</p>
          <p className="text-[10px] text-amber-600 mt-1">The pet sitter hasn't set availability yet</p>
          {onContact && (
            <button onClick={onContact} className="mt-2 px-4 py-1.5 text-[11px] font-semibold text-[#655CBC] border border-[#655CBC]/30 rounded-full hover:bg-[#655CBC]/5 transition">
              Contact sitter directly
            </button>
          )}
        </div>
      )}

      {availableDatesData.length === 0 && (
        <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-center">
          <p className="text-xs font-semibold text-amber-800">Calendar not set up yet</p>
          <p className="text-[10px] text-amber-600 mt-1">This pet sitter hasn't configured their availability</p>
          {onContact && (
            <button onClick={onContact} className="mt-2 px-4 py-1.5 text-[11px] font-semibold text-[#655CBC] border border-[#655CBC]/30 rounded-full hover:bg-[#655CBC]/5 transition">
              Contact sitter directly
            </button>
          )}
        </div>
      )}

      <div className="flex justify-between items-center mb-3">
        <button onClick={() => changeMonth(-1)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition">
          <FaChevronLeft className="text-gray-400 text-xs" />
        </button>
        <h2 className="text-sm font-bold text-gray-900">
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
        {calendarDays.map((day, index) => {
          if (day === null) return <div key={index}></div>;

          const dateStr = getDateStr(day);
          const isAvailable = availableDates.has(dateStr);
          const isSelected = selectedDate === dateStr;
          const isToday = dateStr === today;
          const past = isPast(dateStr);

          return (
            <button
              key={index}
              className={`w-9 h-9 rounded-lg text-[12px] font-medium transition-all duration-150 mx-auto relative
                ${isSelected
                  ? 'bg-[#43623D] text-white shadow-sm'
                  : isAvailable && isSpecial
                  ? 'bg-[#e8f0e6] text-[#43623D] font-bold hover:bg-[#43623D] hover:text-white hover:scale-105'
                  : past
                  ? 'text-gray-300 cursor-not-allowed line-through'
                  : isToday
                  ? 'ring-1 ring-[#43623D] text-gray-700 font-bold'
                  : 'text-gray-400 bg-gray-50 cursor-not-allowed'}
              `}
              disabled={(!isAvailable && isSpecial) || past}
              onClick={() => handleClick(dateStr)}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Next available hint — always show if there's a future date */}
      {nextAvailable && (
        <div className="mt-4 bg-[#e8f0e6] rounded-xl px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-[#43623D] uppercase tracking-wider">Next available</p>
            <p className="text-sm font-semibold text-gray-900 mt-0.5">{formatNextDate(nextAvailable)}</p>
          </div>
          <button
            onClick={() => {
              const d = new Date(nextAvailable + "T12:00:00");
              setCurrentDate(d);
              handleClick(nextAvailable);
            }}
            className="px-3 py-1.5 text-[11px] font-bold text-white bg-[#43623D] rounded-full hover:opacity-90 transition"
          >
            Select
          </button>
        </div>
      )}

      {/* Legend — below calendar */}
      <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-[#e8f0e6] border border-[#43623D]/30" />
          <span className="text-[10px] text-gray-500">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-gray-100" />
          <span className="text-[10px] text-gray-500">Unavailable</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded ring-1 ring-[#43623D] bg-white" />
          <span className="text-[10px] text-gray-500">Today</span>
        </div>
      </div>
    </div>
  );
};
