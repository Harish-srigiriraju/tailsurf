import { FiClock, FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

export function TimeSlotList({ availableSlots, deleteSlotById, onEditSlot, onAddSlot }) {
  const formatTime24 = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const uniqueSlots = [];
  const slotKeys = new Set();
  for (const slot of availableSlots) {
    if (slot.additionalStatus !== "ONLY_HOURLY") continue;
    const key = `${slot.startTime}-${slot.endTime}`;
    if (!slotKeys.has(key)) {
      slotKeys.add(key);
      uniqueSlots.push(slot);
    }
  }

  if (!uniqueSlots.length) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[13px] font-semibold text-gray-900">Available Time Slots</h3>
        <button
          onClick={onAddSlot}
          className="flex items-center gap-1 text-[11px] font-semibold text-gray-900 bg-gray-100 hover:bg-gray-200 px-2.5 py-1.5 rounded-lg transition"
        >
          <FiPlus className="text-xs" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {uniqueSlots.map((slot) => (
          <div
            key={slot.id}
            className="flex items-center justify-between bg-gray-50 rounded-lg border border-gray-200 px-4 py-2.5"
          >
            <span className="flex items-center gap-2 text-[13px] text-gray-700">
              <FiClock className="text-gray-400 text-xs" />
              {formatTime24(slot.startTime)} — {formatTime24(slot.endTime)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onEditSlot(slot)}
                className="w-7 h-7 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition"
              >
                <FiEdit2 className="text-xs" />
              </button>
              <button
                onClick={() => { if (window.confirm("Delete this time slot?")) deleteSlotById(slot.id); }}
                className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500 transition"
              >
                <FiTrash2 className="text-xs" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
