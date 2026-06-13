import { useDispatch } from "react-redux";
import { FaChevronLeft } from "react-icons/fa";
import { formatHeader } from "../../../utils/formators";
import { setBookingForm } from "../../../store/slice/bookingSlice";
import { Link } from "react-router-dom";
import { fromZonedTime, formatInTimeZone } from "date-fns-tz";

export const TimeSlotViewer = ({ selectedDate, slots }) => {
  const dispatch = useDispatch();

  const formatTime = (utcString, fromTimeZone) => {
    try {
      const userZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      // Convert from the original slot timezone
      const zonedDate = fromZonedTime(utcString, fromTimeZone);

      // Format it in user's timezone
      return formatInTimeZone(zonedDate, userZone, "hh:mm a");
    } catch (err) {
      console.error("Error formatting time:", err);
      return "Invalid Time";
    }
  };

  const handleblockTime = (timeId) => {
    sessionStorage.setItem("timeId", timeId);
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-sm w-full max-w-md">
      <h2 className="flex items-center gap-2 text-[#626263] text-[14px] font-medium mb-4">
        <FaChevronLeft />
        {selectedDate ? formatHeader(selectedDate) : "Select a date"}
      </h2>

      {slots.length === 0 ? (
        <p className="text-gray-500">No available slots for this day.</p>
      ) : (
        <ul className="space-y-2">
          {slots.map((slot) => (
            <Link to="/booking/details" key={slot.id}>
              <li
                className="p-2 mb-3 border text-[#646464] hover:bg-[#dad7d782] rounded-lg font-medium"
                onClick={() => {
                  handleblockTime(slot?.id);
                  dispatch(
                    setBookingForm({
                      date: selectedDate,
                      time: `${formatTime(slot.startTime, slot.timeZone)} - ${formatTime(
                        slot.endTime,
                        slot.timeZone
                      )}`
                    })
                  );
                }}
              >
                {formatTime(slot.startTime, slot.timeZone)} - {formatTime(slot.endTime, slot.timeZone)}
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
};
