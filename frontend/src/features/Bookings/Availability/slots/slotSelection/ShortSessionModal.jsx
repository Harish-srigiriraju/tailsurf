export function ShortSessionModal({
  show,
  onClose,
  errors,
  fromTime,
  toTime,
  setFromTime,
  setToTime,
  HOURS,
  saveShortSession,
}) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 space-y-4">
        <h2 className="text-[15px] font-semibold text-gray-900">Add Time Slot</h2>
        {errors && <p className="text-red-500 text-[12px]">{errors}</p>}
        <div>
          <label className="block text-[13px] font-medium text-gray-700 mb-1">From</label>
          <select
            className="w-full px-3 py-2.5 text-[14px] bg-white rounded-lg border border-gray-200 text-gray-900 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all"
            value={fromTime}
            onChange={(e) => setFromTime(e.target.value)}
          >
            <option value="">Select Time</option>
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>{hour}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[13px] font-medium text-gray-700 mb-1">To</label>
          <select
            className="w-full px-3 py-2.5 text-[14px] bg-white rounded-lg border border-gray-200 text-gray-900 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all"
            value={toTime}
            onChange={(e) => setToTime(e.target.value)}
          >
            <option value="">Select Time</option>
            {HOURS.filter((hour) => !fromTime || hour > fromTime).map((hour) => (
              <option key={hour} value={hour}>{hour}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={saveShortSession}
            className="px-4 py-2 text-[13px] font-semibold rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
