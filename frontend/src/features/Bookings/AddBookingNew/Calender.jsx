import React, {useState,useEffect} from 'react'
import { useDispatch } from 'react-redux';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const CustomCalendar = ({ onDateSelect=[], availableDatesData=[],isSpecial=true }) => {

  const [currentDate, setCurrentDate] = useState(new Date());
  const [availableDates, setAvailableDates] = useState(new Set());
  const [priceType, setPriceType] = useState('')
  const [selectedDate, setSelectedDate] = useState(null);

  const dispatch = useDispatch()
  const serviceDetails = sessionStorage.getItem('serviceType');

  useEffect(()=>{
    if(serviceDetails) {
      setPriceType(JSON.parse(serviceDetails))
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
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const handleClick = (dateStr) => {
    setSelectedDate(dateStr);
    onDateSelect(dateStr);
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex justify-between items-center mb-5">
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
        {generateCalendar().map((day, index) => {
          if (day === null) return <div key={index}></div>;

          const dateStr = getDateStr(day);
          const isAvailable = availableDates.has(dateStr);
          const isSelected = selectedDate === dateStr;
          const isToday = dateStr === today;

          return (
            <button
              key={index}
              className={`w-9 h-9 rounded-lg text-[12px] font-medium transition-all duration-150 mx-auto
                ${isSelected
                  ? 'bg-[#43623D] text-white shadow-sm'
                  : isAvailable && isSpecial
                  ? 'bg-[#e8f0e6] text-[#43623D] font-bold hover:bg-[#43623D] hover:text-white hover:scale-105'
                  : isToday
                  ? 'ring-1 ring-gray-300 text-gray-700'
                  : 'text-gray-400 cursor-not-allowed'}
              `}
              disabled={!isAvailable && isSpecial}
              onClick={() => handleClick(dateStr)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
