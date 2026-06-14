// src/pages/BookSlot.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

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

      // Day/Night booking: direct confirmation
      if (
        (selectedPriceType === "Day" || selectedPriceType === "Night") &&
        additionalStatus === "ONLY_DAY_AND_NIGHT"
      ) {
        dispatch(setBookingForm({ date: dateStr }));
        sessionStorage.setItem("timeId", slot.id);
        navigate("/booking/details");
        return;
      }

      // Hourly slots
      if (selectedPriceType === "Hourly" && additionalStatus === "ONLY_HOURLY") {
        generateTimeChunks(startDate, endDate, 60).forEach((chunk) => {
          generatedSlots.push({ ...chunk, id: slot.id, timeZone: slot.timeZone });
        });
      }

      // 30-Minute slots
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
    <div className="flex flex-col md:flex-row">
      {/* Calendar */}
      <div
        className={`${hideRightBlock ? "w-full" : "w-full md:w-1/2"} p-4 sm:p-7 ml-0 sm:ml-5 bg border rounded-xl`}
      >
        <h1 className="pb-5 text-gray-900 font-semibold text-[14px]">Select Available Date</h1>
        <p className="text-gray-400 w-full sm:w-[60%] pb-5">
          Choose a date highlighted on the calendar to book your pet sitting appointment.
        </p>
        <div className="border rounded-lg py-5 w-full">
          <CustomCalendar
            onDateSelect={handleDateChange}
            availableDatesData={availability}
          />
        </div>
        <p className="text-gray-400 pt-2">Highlighted dates show pet sitter availability.</p>
      </div>

      {/* Time Slots */}
      <div
        className={`${hideRightBlock || ["Day", "Night"].includes(selectedPriceType) ? "hidden" : "w-full md:w-1/2"} p-4 sm:p-7 ml-0 sm:ml-5 mt-4 md:mt-0 bg border rounded-xl`}
      >
        <h1 className="pb-5 text-gray-900 font-semibold text-[14px]">Select Time Slot</h1>
        <p className={`${!selectedDate && "hidden"} text-gray-400 w-[60%] pb-5`}>
          Choose an available time on {formatHeader(selectedDate)}
        </p>
        <TimeSlotViewer selectedDate={selectedDate} slots={timeSlots} />
      </div>
    </div>
  );
};

export default BookSlot;
