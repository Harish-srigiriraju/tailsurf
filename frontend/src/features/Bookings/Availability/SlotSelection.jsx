import React, { useState, useEffect, useMemo } from "react";
import { FaChevronLeft, FaChevronRight, FaTrash } from "react-icons/fa";
import Toggle from "../../../ui/ui/Toggle";
import { PiBedLight } from "react-icons/pi";
import { CiCalendar, CiClock2 } from "react-icons/ci";
import { BsSuitcaseLg } from "react-icons/bs";
import { GoDotFill } from "react-icons/go";
import { MdPets } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import {  FaPlus } from "react-icons/fa";
import { updateSlotBooking } from "../../../services/booking/manageBookings/updateSlotService";
import {
  fetchSlotsDetails,
  getScheduledSlots,
} from "../../../services/booking/manageBookings/fetchScheduledSlotsService";
import WeeklyHoursModal from "../../../ui/modal/WeeklyHourModal";
import {
  deleteSlot,
  scheduleSlots,
} from "../../../services/booking/manageBookings/scheduleSlotsService";
import { toastr } from "../../../utils/toastr";
import { useSelector } from "react-redux";
import { formatHeader } from "../../../utils/formators";
import { CalendarGrid } from "./slots/slotSelection/CalendarGrid";
import { CalendarLegend } from "./slots/slotSelection/CalendarLegend";
import { TimeSlotList } from "./slots/slotSelection/TimeSlotList";
import { ShortSessionModal } from "./slots/slotSelection/ShortSessionModal";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

 

const getLocalDateString = (date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const AvailabilityManager = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [shortMonth, setShortMonth] = useState(new Date());
  const [extendedAvailableDates, setExtendedAvailableDates] = useState(
    new Set()
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [overAllSlots, setOverAllSlots] = useState([]);
  const [shortAvailableDates, setShortAvailableDates] = useState({});
  const [shortSessionModal, setShortSessionModal] = useState(false);
  const [shortSessionDate, setShortSessionDate] = useState(null);
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");
  const [errors, setErrors] = useState("");
  const [showDefaultHourModal, setShowDefaultHourModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [activeTab, setActiveTab] = useState("extended");

  const timezone = useSelector((state) => state.bookingForm.timezone);

  const userID = sessionStorage.getItem("userId");

  const startOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  );
  const endOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  );
  const startDay = startOfMonth.getDay();
  const totalDays = endOfMonth.getDate();

  const generateCalendarDays = () => {
    const days = [];
    for (let i = 0; i < startDay + totalDays; i++) {
      if (i < startDay) days.push(null);
      else
        days.push(
          new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            i - startDay + 1
          )
        );
    }
    return days;
  };

  const getAllSlots = async () => {
    try {
      const response = await getScheduledSlots(userID);
      setOverAllSlots(response);
    } catch (err) {
    }
  };

  useEffect(() => {
    getAllSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      if (selectedDate) {
        const response = await fetchSlotsDetails(userID, selectedDate);
        setAvailableSlots(response);
      }
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchSlots();
  }, [selectedDate, userID]);

  const generateTimeSlots24H = () => {
    const slots = [];
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    for (let i = 0; i < 48; i++) {
      const hours = start.getHours().toString().padStart(2, "0");
      const minutes = start.getMinutes().toString().padStart(2, "0");
      const formatted = `${hours}:${minutes}`;
      slots.push(formatted);
      start.setMinutes(start.getMinutes() + 30);
    }
    return slots;
  };

  const HOURS = useMemo(() => generateTimeSlots24H(), []);

  const handleExtendedDateClick = (dateStr) => {
    setSelectedDate(dateStr);
  };

  const handleShortSessionClick = (dateStr) => {
    setSelectedDate(dateStr);
    setShortSessionDate(dateStr);
    setShortSessionModal(true);
    setErrors("");
    setFromTime("");
    setToTime("");
  };

  const saveShortSession = async () => {
    if (!fromTime || !toTime) {
      setErrors("Both from and to times are required");
      return;
    }
    const existingSlots = availableSlots.filter(s => s.additionalStatus === "ONLY_HOURLY");
    const newFrom = `${selectedDate}T${fromTime}:00`;
    const newTo = `${selectedDate}T${toTime}:00`;
    const overlapping = existingSlots.some(s => {
      const sStart = s.startTime;
      const sEnd = s.endTime;
      return newFrom < sEnd && newTo > sStart;
    });
    if (overlapping) {
      setErrors("This time overlaps with an existing slot");
      return;
    }
    try {
      const bookingData = {
        startTime: `${selectedDate}T${fromTime}:00`,
        endTime: `${selectedDate}T${toTime}:00`,
        status: "AVAILABLE",
        additionalStatus: "ONLY_HOURLY",
        timeZone: timezone,
      };
      await scheduleSlots(userID, bookingData);
      await Promise.all([fetchSlots(), getAllSlots()]);

      toastr.success("successfully created the Short slots");
    } catch (err) {
    }
    const sessions = shortAvailableDates[shortSessionDate] || [];
    sessions.push({ from: fromTime, to: toTime });
    setShortAvailableDates({
      ...shortAvailableDates,
      [shortSessionDate]: sessions,
    });
    setShortSessionModal(false);
  };

  const deleteSlotById = async (slotID) => {
    try {
      await deleteSlot(slotID);
      await Promise.all([getAllSlots(), fetchSlots()]);
      toastr.success("Successfully Deleted slot");
    } catch (err) {
    }
  };

  const formatTime24 = (isoString) => {
    const date = new Date(isoString);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  // Helper to check if selectedDate is available for day/overnight
  const isDaySlotAvailable = (dateStr) => {
    if (!dateStr) return false;
    return overAllSlots?.some((slot) => {
      const slotDate = slot.startTime?.split("T")[0];
      return (
        slotDate === dateStr &&
        slot.status === "AVAILABLE" &&
        slot.additionalStatus === "ONLY_DAY_AND_NIGHT"
      );
    });
  };

  return (
    <div className="space-y-5">
      {/* Tab switcher */}
      <div className="flex border-b border-gray-200 bg-white rounded-t-xl px-4">
        <button
          onClick={() => setActiveTab("extended")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-all relative ${
            activeTab === "extended"
              ? "text-[#43623D]"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <PiBedLight className="text-base" />
          Extended Stay
          <span className="text-[9px] text-gray-400 font-normal">Overnight / Day</span>
          {activeTab === "extended" && <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#43623D] rounded-full" />}
        </button>
        <button
          onClick={() => setActiveTab("short")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-all relative ${
            activeTab === "short"
              ? "text-[#3B5AE6]"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <MdPets className="text-base" />
          Short Sessions
          <span className="text-[9px] text-gray-400 font-normal">30min / 60min</span>
          {activeTab === "short" && <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#3B5AE6] rounded-full" />}
        </button>
      </div>

      {/* Extended Stay Section */}
      <section className={`bg-white rounded-xl border border-gray-200 p-5 ${activeTab !== "extended" ? "hidden" : ""}`}>
        <div>
          <p className="text-[12px] text-gray-500 mb-1">
            Toggle dates on/off for boarding, day care, and overnight services.
          </p>
          <p className="flex items-center gap-1.5 mt-3 text-[13px] text-gray-700 font-medium">
            <CiCalendar className="text-sm" />
            Select a date to toggle availability
          </p>
        </div>
        <div className="flex mt-5 gap-8">
          <div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => {
                    const d = new Date(currentMonth);
                    if (d.getMonth() === new Date().getMonth() && d.getFullYear() === new Date().getFullYear()) return;
                    setCurrentMonth(new Date(d.getFullYear(), d.getMonth() - 1, 1));
                  }}
                  className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition"
                >
                  <FaChevronLeft className="text-gray-400 text-xs" />
                </button>
                <span className="text-[14px] font-semibold text-gray-900">
                  {currentMonth.toLocaleString("default", { month: "long" })}{" "}
                  {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={() => {
                    const d = new Date(currentMonth);
                    const maxMonth = new Date();
                    maxMonth.setMonth(maxMonth.getMonth() + 6);
                    if (d >= maxMonth) return;
                    setCurrentMonth(new Date(d.getFullYear(), d.getMonth() + 1, 1));
                  }}
                  className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition"
                >
                  <FaChevronRight className="text-gray-400 text-xs" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {DAYS.map((day) => (
                  <div key={day} className="text-[10px] font-semibold text-gray-400 uppercase py-1">{day}</div>
                ))}
              </div>
              <CalendarGrid
                currentMonth={currentMonth}
                overAllSlots={overAllSlots}
                getLocalDateString={getLocalDateString}
                generateCalendarDays={generateCalendarDays}
                onDateClick={handleExtendedDateClick}
                slotType="ALL"
                extendedAvailableDates={extendedAvailableDates}
              />
            </div>
            <CalendarLegend
              items={[
                {
                  color: "#16a34a",
                  label: "Available for Daily/Overnight Services",
                },
                { color: "#fc0404", label: "Unavailable" },
              ]}
            />
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4 h-fit">
            <h3 className="text-[14px] font-semibold text-gray-900">
              {selectedDate
                ? formatHeader((selectedDate))
                : "Select a date"}
            </h3>
            <label className="flex items-center gap-3 text-[13px] text-gray-700">
              Available for daily / overnight
              <Toggle
                enabled={isDaySlotAvailable(selectedDate)}
                selectedDate={selectedDate}
                slotId={availableSlots}
                overallDates={[overAllSlots, setOverAllSlots]}
                onChange={(val) => {
                  const newSet = new Set(extendedAvailableDates);
                  if (val) {
                    newSet.add(selectedDate);
                  } else {
                    newSet.delete(selectedDate);
                  }
                  setExtendedAvailableDates(newSet);
                }}
              />
            </label>
          </div>
        </div>
      </section>

      {/* Short Sessions Section */}
      <section className={`bg-white rounded-xl border border-gray-200 p-5 ${activeTab !== "short" ? "hidden" : ""}`}>
        <div className="w-full flex items-start justify-between">
          <div>
            <p className="text-[12px] text-gray-500 mb-1">
              Set specific time windows for walks, drop-ins, and other short visits.
            </p>
            <p className="flex items-center gap-1.5 mt-3 text-[13px] text-gray-700 font-medium">
              <CiCalendar className="text-sm" />
              Select a date to add time slots
            </p>
          </div>

        </div>
        <div className="flex mt-6 gap-10">
          <div className="border pl-5 py-2 pr-32">
            <div className="flex items-center justify-between gap-2 text-[13px] ">
              <button
                onClick={() => {
                  const d = new Date(shortMonth);
                  if (d.getMonth() === new Date().getMonth() && d.getFullYear() === new Date().getFullYear()) return;
                  setShortMonth(new Date(d.getFullYear(), d.getMonth() - 1, 1));
                }}
              >
                <FaChevronLeft className="text-gray-500 border p-1 text-[15px] rounded" />
              </button>
              {shortMonth.toLocaleString("default", { month: "long" })}{" "}
              {shortMonth.getFullYear()}
              <button
                onClick={() => {
                  const d = new Date(shortMonth);
                  const maxMonth = new Date();
                  maxMonth.setMonth(maxMonth.getMonth() + 6);
                  if (d >= maxMonth) return;
                  setShortMonth(new Date(d.getFullYear(), d.getMonth() + 1, 1));
                }}
              >
                <FaChevronRight className="text-gray-500 border p-1 text-[15px] rounded" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-4 text-center font-medium text-gray-600 mb-4">
              {DAYS.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>
            <CalendarGrid
              currentMonth={shortMonth}
              overAllSlots={overAllSlots}
              getLocalDateString={getLocalDateString}
              generateCalendarDays={() => {
                const sm = new Date(shortMonth.getFullYear(), shortMonth.getMonth(), 1);
                const em = new Date(shortMonth.getFullYear(), shortMonth.getMonth() + 1, 0);
                const sd = sm.getDay();
                const td = em.getDate();
                const days = [];
                for (let i = 0; i < sd + td; i++) {
                  if (i < sd) days.push(null);
                  else days.push(new Date(shortMonth.getFullYear(), shortMonth.getMonth(), i - sd + 1));
                }
                return days;
              }}
              onDateClick={(dateStr) => {
                handleShortSessionClick(dateStr);
                setSelectedDate(dateStr);
              }}
              slotType="ONLY_HOURLY"
            />
            <CalendarLegend
              items={[
                { color: "#2563eb", label: "Available for Hourly Services" },
                { color: "#fc0404", label: "Unavailable" },
              ]}
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-[14px] font-medium">
              {shortSessionDate
                ? formatHeader((shortSessionDate))
                : "Select a date"}
            </h3>
         <TimeSlotList
  availableSlots={availableSlots}
  formatTime24={formatTime24}
  deleteSlotById={deleteSlotById}
  onEditSlot={(slot) => {
    const [startH, startM] = new Date(slot.startTime).toTimeString().split(":");
    const [endH, endM] = new Date(slot.endTime).toTimeString().split(":");

    setSelectedDate(slot.startTime.split("T")[0]);
    setFromTime(`${startH}:${startM}`);
    setToTime(`${endH}:${endM}`);
    setEditingSlot(slot);
    setShortSessionModal(true);
  }}
  onAddSlot={() => {
    setEditingSlot(null);
    setFromTime("");
    setToTime("");
    setShortSessionModal(true);
  }}
/>
          </div>
        </div>
      </section>

      {/* Modal */}
      <ShortSessionModal
        show={shortSessionModal}
        onClose={() => {
          setShortSessionModal(false);
          setEditingSlot(null);
        }}
        errors={errors}
        fromTime={fromTime}
        toTime={toTime}
        setFromTime={setFromTime}
        setToTime={setToTime}
        HOURS={HOURS}
        saveShortSession={async () => {
          if (!fromTime || !toTime) {
            setErrors("Both from and to times are required");
            return;
          }

          const slotData = {
            startTime: `${selectedDate}T${fromTime}:00`,
            endTime: `${selectedDate}T${toTime}:00`,
            status: "AVAILABLE",
            additionalStatus: "ONLY_HOURLY",
            timeZone: timezone,
          };

          try {
            if (editingSlot) {
              await updateSlotBooking(editingSlot.id, slotData);
              toastr.success("Successfully updated the slot");
            } else {
              await scheduleSlots(userID, slotData);
              toastr.success("Successfully created the short slot");
            }

            await fetchSlots();
            await getAllSlots();
          } catch (err) {
          }

          setShortSessionModal(false);
          setEditingSlot(null);
        }}
      />

      {showDefaultHourModal && (
        <WeeklyHoursModal
          onClose={() => setShowDefaultHourModal(false)}
          onSave={() => {}}
        />
      )}
    </div>
  );
};

export default AvailabilityManager;

