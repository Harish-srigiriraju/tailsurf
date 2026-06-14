import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FiCalendar, FiClock } from "react-icons/fi";

import { getAvailableSlots } from "../../../services/booking/checkSlotsService";
import {
  setBookingForm,
  setSelectedDate,
  setSlotTime,
} from "../../../store/slice/bookingSlice";

import { formatHeader } from "../../../utils/formators";
import { CustomCalendar } from "./Calender";
import { TimeSlotViewer } from "./TimeSlotViewer";

const BookSlot = ({ hideRightBlock }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [availability, setAvailability] = useState([]);
  const [serviceList, setServiceList] = useState([]);

  const userId = sessionStorage.getItem("userId");
  const serviceType = sessionStorage.getItem("serviceType");

  const selectedDate = useSelector((state) => state.bookingForm.selectedDate);
  const timeSlots = useSelector((state) => state.bookingForm.slotTime ?? []);

  useEffect(() => {
    const fetchAvailableDates = async () => {
      try {
        const response = await getAvailableSlots(userId);
        setAvailability(response);
      } catch (err) {
        console.error("Error fetching slots:", err);
      }
    };
    fetchAvailableDates();
  }, [userId]);

  useEffect(() => {
    if (serviceType) {
      setServiceList(JSON.parse(serviceType));
    }
  }, [serviceType]);

  const selectedPriceType = serviceList?.priceType;

  const handleDateChange = (dateStr) => {
    dispatch(setSelectedDate(dateStr));

    const filtered = availability.filter((slot) => {
      const slotDate = new Date(slot.startTime).toLocaleDateString("en-CA");
      return slot.status === "AVAILABLE" && slotDate === dateStr;
    });

    const generatedSlots = [];

    for (const slot of filtered) {
      const startDate = new Date(slot.startTime);
      const endDate = new Date(slot.endTime);
      const additionalStatus = slot.additionalStatus;

      if (
        (selectedPriceType === "Day" || selectedPriceType === "Night") &&
        additionalStatus === "ONLY_DAY_AND_NIGHT"
      ) {
        dispatch(setBookingForm({ date: dateStr }));
        sessionStorage.setItem("timeId", slot.id);
        navigate("/booking/details");
        return;
      }

      if (selectedPriceType === "Hourly" && additionalStatus === "ONLY_HOURLY") {
        generateTimeChunks(startDate, endDate, 60).forEach((chunk) => {
          generatedSlots.push({ ...chunk, id: slot.id, timeZone: slot.timeZone });
        });
      }

      if (selectedPriceType === "THIRTY_MIN" && additionalStatus === "ONLY_HOURLY") {
        generateTimeChunks(startDate, endDate, 30).forEach((chunk) => {
          generatedSlots.push({ ...chunk, id: slot.id, timeZone: slot.timeZone });
        });
      }
    }

    dispatch(setSlotTime(generatedSlots));
  };

  const generateTimeChunks = (start, end, intervalMins) => {
    const chunks = [];
    let current = new Date(start);
    while (current < end) {
      const next = new Date(current.getTime() + intervalMins * 60 * 1000);
      if (next > end) break;
      chunks.push({ startTime: new Date(current), endTime: next });
      current = next;
    }
    return chunks;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#655CBC]/10 rounded-full mb-4">
          <span className="text-sm">🐾</span>
          <span className="text-xs font-bold text-[#655CBC] uppercase tracking-wider">Book a Session</span>
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">Pick a date & time</h1>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          Select an available date and time slot that works for you and your furry friend.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Calendar card */}
        <div className={`${hideRightBlock ? "w-full" : "w-full md:w-1/2"} bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm`}>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#655CBC]/10 flex items-center justify-center">
              <FiCalendar className="text-[#655CBC] text-sm" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Select Date</h2>
              <p className="text-[10px] text-gray-400">Green dates are available</p>
            </div>
          </div>
          <div className="p-5">
            <CustomCalendar
              onDateSelect={handleDateChange}
              availableDatesData={availability}
            />
          </div>
        </div>

        {/* Time slots card */}
        <div className={`${hideRightBlock || ["Day", "Night"].includes(selectedPriceType) ? "hidden" : "w-full md:w-1/2"} bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm`}>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#E8945A]/10 flex items-center justify-center">
              <FiClock className="text-[#E8945A] text-sm" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Select Time</h2>
              <p className="text-[10px] text-gray-400">
                {selectedDate ? formatHeader(selectedDate) : "Pick a date first"}
              </p>
            </div>
          </div>
          <div className="p-5">
            {!selectedDate ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <span className="text-3xl mb-3">⏰</span>
                <p className="text-sm font-semibold text-gray-800">Select a date first</p>
                <p className="text-xs text-gray-400 mt-1">Available time slots will appear here</p>
              </div>
            ) : (
              <TimeSlotViewer selectedDate={selectedDate} slots={timeSlots} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookSlot;
