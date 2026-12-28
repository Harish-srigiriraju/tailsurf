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
import { toastr } from "../../../utils/toastr";
import { CustomCalendar } from "./Calender";
import { TimeSlotViewer } from "./TimeSlotViewer";
import ContactModal from "../../../ui/modal/ContactModal";
import { sendEmail } from "../../../services/sendEmailsService";

const BookSlot = ({ hideRightBlock }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [availability, setAvailability] = useState([]);
  const [serviceList, setServiceList] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactFormData, setContactFormData] = useState(null);
  const [messageSent, setMessageSent] = useState(false);

  const userId = sessionStorage.getItem("bookingUserId") || sessionStorage.getItem("userId");
  const serviceType = sessionStorage.getItem("serviceType");

  const selectedDate = useSelector((state) => state.bookingForm.selectedDate);
  const timeSlots = useSelector((state) => state.bookingForm.slotTime ?? []);

  useEffect(() => {
    const fetchAvailableDates = async () => {
      setLoadingSlots(true);
      try {
        const response = await getAvailableSlots(userId);
        setAvailability(response);
      } catch (err) {
        console.error("Error fetching slots:", err);
        toastr.error("Couldn't load the calendar. Please refresh the page.");
      } finally {
        setLoadingSlots(false);
      }
    };
    fetchAvailableDates();
  }, [userId]);

  useEffect(() => {
    if (serviceType) {
      try { setServiceList(JSON.parse(serviceType)); } catch (e) {}
    }
  }, [serviceType]);

  const selectedPriceType = serviceList?.priceType;

  const handleDateChange = (dateStr) => {
    dispatch(setSelectedDate(dateStr));
    sessionStorage.setItem("bookingSelectedDate", dateStr);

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

  useEffect(() => {
    const savedDate = sessionStorage.getItem("bookingSelectedDate");
    if (savedDate && !selectedDate && availability.length > 0) {
      handleDateChange(savedDate);
    }
  }, [availability]);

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

  const sitterName = sessionStorage.getItem("userName") || "";
  const sitterId = sessionStorage.getItem("userId") || "";

  const handleContactSitter = () => {
    setMessageSent(false);
    setContactOpen(true);
  };

  const handleSendEmail = async () => {
    try {
      const response = await sendEmail(sitterId, {
        name: contactFormData.name,
        email: contactFormData.email,
        message: contactFormData.message,
      });
      toastr.success("Message sent!");
      setMessageSent(true);
      setTimeout(() => setContactOpen(false), 3000);
    } catch (err) {
      toastr.error("Couldn't send your message. Please try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-4 mt-4">
        {/* Calendar card */}
        <div className={`${hideRightBlock ? "w-full" : "w-full md:w-1/2"} bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm`}>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#655CBC]/10 flex items-center justify-center">
              <FiCalendar className="text-[#655CBC] text-sm" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">Select Date</h2>
          </div>
          <div className="p-5">
            {loadingSlots ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-8 h-8 border-3 border-[#655CBC] border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-xs text-gray-400">Loading availability...</p>
              </div>
            ) : (
              <CustomCalendar
                onDateSelect={handleDateChange}
                availableDatesData={availability}
                onContact={handleContactSitter}
              />
            )}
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

      {contactOpen && (
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          adminName={sitterName}
          handleSend={handleSendEmail}
          formValues={(val) => setContactFormData(val)}
          success={messageSent}
          defaultMessage={serviceList?.serviceName ? `Hi! I'm interested in your ${serviceList.serviceName} service. Are you available?` : ""}
        />
      )}
    </div>
  );
};

export default BookSlot;
