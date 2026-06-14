import React, {useState,useEffect} from 'react'
import { useDispatch } from 'react-redux';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const CustomCalendar = ({ onDateSelect=[], availableDatesData=[],isSpecial=true }) => {

  const [currentDate, setCurrentDate] = useState(new Date());
  const [availableDates, setAvailableDates] = useState(new Set());
  const [priceType, setPriceType] = useState('')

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

  const startOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  );
  const endOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  );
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
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );
    return date.toLocaleDateString("en-CA");
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  return (
    <div className="w-full max-w-md px-3 sm:px-10 py-5 sm:py-7 mx-auto sm:mx-10 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => changeMonth(-1)}>
          <FaChevronLeft className="text-gray-600" />
        </button>
        <h2 className="text-[14px] font-semibold">
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric"
          })}
        </h2>
        <button onClick={() => changeMonth(1)}>
          <FaChevronRight className="text-gray-600" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center font-medium text-gray-600 mb-2">
        {DAYS.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2 gap-y-5 text-center">
        {generateCalendar().map((day, index) => {
          if (day === null) return <div key={index}></div>;

          const dateStr = getDateStr(day);
          const isAvailable = availableDates.has(dateStr);

          return (
            <button
              key={index}
              className={`p-2 rounded-lg text-sm font-medium transition-all duration-200
                ${isAvailable && isSpecial
                  ? 'bg-[#43623D] text-white shadow-sm hover:bg-[#3B5AE6] hover:scale-105 hover:shadow-sm'
                  : 'text-[#747474] cursor-not-allowed'}
              `}
              disabled={!isAvailable && isSpecial}
              onClick={() => onDateSelect(dateStr)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
