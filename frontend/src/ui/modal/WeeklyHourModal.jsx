import React, { useEffect, useRef, useState } from 'react';
import { CiClock2 } from "react-icons/ci";
import { getuserProfileDetails } from '../../services/userProfileService';
import { submitUserProfile } from '../../services/createProfileService';
import { generateYearSlots } from '../../services/booking/checkSlotsService';
import { toastr } from '../../utils/toastr';

const daysOfWeek = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

export default function WeeklyHoursModal({ onClose }) {
  const [availability, setAvailability] = useState({});
  const [originalAvailability, setOriginalAvailability] = useState({});
  const [loading, setLoading] = useState(false);

  const userID = sessionStorage.getItem('userId');

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    try {
      const response = await getuserProfileDetails(userID);
      setAvailability(response.availability);
      setOriginalAvailability(response.availability);
    } catch (err) {
    }
  };

  const handleTimeChange = (day, type, value) => {
    const current = availability[day];
    if (current === 'Closed') return;
    const [start, end] = current.split(' - ');
    const updated = type === 'start' ? `${value} - ${end}` : `${start} - ${value}`;
    setAvailability({ ...availability, [day]: updated });
  };

  const handleMarkUnavailable = (day) => {
    setAvailability({ ...availability, [day]: 'Closed' });
  };

  const handleAddSlot = (day) => {
    setAvailability({ ...availability, [day]: '9:00 AM - 5:00 PM' });
  };

  const handleSave = async () => {
    if (loading) return;
    setLoading(true);

    const errors = daysOfWeek.filter(day => {
      const value = availability[day];
      if (value === 'Closed') return false;
      const [start, end] = value.split(' - ');
      return !start || !end;
    });

    if (errors.length) {
      toastr.error('Please provide valid time slots for all open days.');
      setLoading(false);
      return;
    }

    const isChanged = daysOfWeek.some(day => availability[day] !== originalAvailability[day]);
    if (!isChanged) {
      toastr.info("No changes detected.");
      setLoading(false);
      return;
    }

    try {
      const res = await submitUserProfile(userID, { availability: { ...availability } });
      toastr.success("Availability updated.");
      setOriginalAvailability({ ...availability });

      await generateYearSlots(userID);
      onClose?.();
    } catch (err) {
      console.error("Failed to update availability:", err);
      toastr.error("Something went wrong while saving.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl px-10 py-4 rounded-lg shadow-sm">
        <div className="relative">
          <h2 className="flex items-center gap-3 text-[13px] text-[#3B3B3B] font-semibold mb-1">
            <CiClock2 className='text-[14px] cursor-pointer' /> Weekly Hours
          </h2>
          <p className="text-gray-400 mb-2">Set when you are typically available for pet sitting services</p>
          <div className="absolute right-0 top-0 cursor-pointer px-2" onClick={onClose}>
            ✕
          </div>
        </div>

        <div className="space-y-3">
          {daysOfWeek.map((day) => (
            <div key={day} className="flex items-center gap-10 rounded px-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#43623D] text-white flex items-center justify-center font-semibold">
                  {day.charAt(0)}
                </div>
              </div>

              {availability[day] === 'Closed' ? (
                <>
                  <h3 className="mx-5 text-gray-500">Unavailable</h3>
                  <button
                    className="text-gray-600 border py-0.5 px-2 rounded-full"
                    onClick={() => handleAddSlot(day)}
                  >
                    +
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-10 pl-10 border rounded-lg p-1">
                  <TimeInput
                    value={convertTo24Hr(availability[day]?.split(' - ')[0])}
                    onChange={(val) => handleTimeChange(day, 'start', convertTo12Hr(val))}
                  />
                  <span>to</span>
                  <TimeInput
                    value={convertTo24Hr(availability[day]?.split(' - ')[1])}
                    onChange={(val) => handleTimeChange(day, 'end', convertTo12Hr(val))}
                  />
                  <button
                    onClick={() => handleMarkUnavailable(day)}
                    className="text-gray-500 text-[13px] font-bold ml-2"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      <div className="mt-6 flex justify-end gap-3">
  <button
    onClick={onClose}
    className="px-5 py-2 text-base rounded-full bg-gray-100 text-gray-500 shadow hover:bg-gray-200 hover:text-gray-700 transition-all duration-300"
  >
    Cancel
  </button>
  <button
    onClick={handleSave}
    disabled={loading}
    className="px-5 py-2 text-base rounded-full bg-[#43623D] text-white shadow-sm hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {loading ? "Saving..." : "Save Default Hours"}
  </button>
</div>

      </div>
    </div>
  );
}

// ✅ Opens time picker when clicking anywhere
function TimeInput({ value, onChange }) {
  const inputRef = useRef();

  const triggerPicker = () => {
    inputRef.current?.showPicker?.();
  };

  return (
    <div className="flex items-center gap-5 cursor-pointer">
      <CiClock2 className="text-[14px] text-gray-600 cursor-pointer" onClick={triggerPicker} />
      <input
        type="time"
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={triggerPicker} // ✅ triggers picker on any input click or tab
        className="text-base p-1 rounded border border-gray-200 cursor-pointer"
      />
    </div>
  );
}


// Convert "9:00 AM" to "09:00"
function convertTo24Hr(timeStr) {
  if (!timeStr) return '';
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':');
  if (modifier === 'PM' && hours !== '12') hours = parseInt(hours) + 12;
  if (modifier === 'AM' && hours === '12') hours = '00';
  return `${hours.toString().padStart(2, '0')}:${minutes}`;
}

// Convert "09:00" to "9:00 AM"
function convertTo12Hr(time24) {
  if (!time24) return '';
  let [hours, minutes] = time24.split(':');
  const suffix = +hours >= 12 ? 'PM' : 'AM';
  hours = (+hours % 12 || 12).toString();
  return `${hours}:${minutes} ${suffix}`;
}
