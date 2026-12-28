import { useState } from "react";
import { FiClock, FiX } from "react-icons/fi";

const formatTo12h = (time24) => {
  if (!time24) return "";
  const [h, m] = time24.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const h12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${h12}:${m} ${ampm}`;
};

const QuickTimeGrid = ({ times, selected, onSelect, disabled = [] }) => {
  const morning = times.filter((t) => parseInt(t.split(":")[0]) < 12);
  const afternoon = times.filter((t) => { const h = parseInt(t.split(":")[0]); return h >= 12 && h < 17; });
  const evening = times.filter((t) => parseInt(t.split(":")[0]) >= 17);

  const Section = ({ label, slots }) => (
    slots.length > 0 && (
      <div className="mb-3">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">{label}</p>
        <div className="flex flex-wrap gap-1.5">
          {slots.map((t) => {
            const isDisabled = disabled.includes(t);
            const isSelected = selected === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => !isDisabled && onSelect(t)}
                disabled={isDisabled}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-[#655CBC] text-white shadow-sm"
                    : isDisabled
                    ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                    : "bg-gray-50 text-gray-700 hover:bg-[#655CBC]/10 hover:text-[#655CBC] border border-gray-100"
                }`}
              >
                {formatTo12h(t)}
              </button>
            );
          })}
        </div>
      </div>
    )
  );

  return (
    <div className="max-h-48 overflow-y-auto pr-1" style={{ scrollbarWidth: "thin" }}>
      <Section label="Morning" slots={morning} />
      <Section label="Afternoon" slots={afternoon} />
      <Section label="Evening" slots={evening} />
    </div>
  );
};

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
  const [saving, setSaving] = useState(false);
  const [activeField, setActiveField] = useState("from");
  const [repeatWeekly, setRepeatWeekly] = useState(false);
  const [repeatWeeks, setRepeatWeeks] = useState(4);

  if (!show) return null;

  const disabledTo = fromTime ? HOURS.filter((h) => h <= fromTime) : HOURS;

  const handleSave = async () => {
    setSaving(true);
    try { await saveShortSession(repeatWeekly, repeatWeeks); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <FiClock className="text-[#655CBC]" />
            <h2 className="text-sm font-bold text-gray-900">Add Time Slot</h2>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition">
            <FiX className="text-xs" />
          </button>
        </div>

        <div className="px-5 py-4">
          {errors && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-3">
              <p className="text-red-600 text-xs">{errors}</p>
            </div>
          )}

          {/* Selected time display */}
          <div className="flex gap-3 mb-4">
            <button
              type="button"
              onClick={() => setActiveField("from")}
              className={`flex-1 rounded-xl px-3 py-3 text-center border-2 transition-all ${
                activeField === "from" ? "border-[#655CBC] bg-[#655CBC]/5" : "border-gray-200"
              }`}
            >
              <p className="text-[10px] font-semibold text-gray-400 uppercase">From</p>
              <p className={`text-sm font-bold mt-0.5 ${fromTime ? "text-gray-900" : "text-gray-300"}`}>
                {fromTime ? formatTo12h(fromTime) : "Select"}
              </p>
            </button>
            <div className="flex items-center text-gray-300">→</div>
            <button
              type="button"
              onClick={() => { if (fromTime) setActiveField("to"); }}
              className={`flex-1 rounded-xl px-3 py-3 text-center border-2 transition-all ${
                activeField === "to" ? "border-[#655CBC] bg-[#655CBC]/5" : "border-gray-200"
              } ${!fromTime ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <p className="text-[10px] font-semibold text-gray-400 uppercase">To</p>
              <p className={`text-sm font-bold mt-0.5 ${toTime ? "text-gray-900" : "text-gray-300"}`}>
                {toTime ? formatTo12h(toTime) : "Select"}
              </p>
            </button>
          </div>

          {/* Time grid */}
          {activeField === "from" ? (
            <QuickTimeGrid
              times={HOURS}
              selected={fromTime}
              onSelect={(t) => { setFromTime(t); setActiveField("to"); if (toTime && t >= toTime) setToTime(""); }}
            />
          ) : (
            <QuickTimeGrid
              times={HOURS}
              selected={toTime}
              onSelect={(t) => setToTime(t)}
              disabled={disabledTo}
            />
          )}
        </div>

        {/* Repeat weekly */}
        <div className="px-5 py-3 border-t border-gray-50">
          <label className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-semibold text-gray-900">Repeat weekly</p>
              <p className="text-[11px] text-gray-500">Create this slot every week</p>
            </div>
            <div className="flex items-center gap-2">
              {repeatWeekly && (
                <div className="relative">
                  <select
                    value={repeatWeeks}
                    onChange={(e) => setRepeatWeeks(Number(e.target.value))}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 pr-7 outline-none appearance-none cursor-pointer bg-white"
                  >
                    {[2, 4, 6, 8, 12].map((w) => (
                      <option key={w} value={w}>{w} weeks</option>
                    ))}
                  </select>
                  <div className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={() => setRepeatWeekly(!repeatWeekly)}
                className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 ${repeatWeekly ? 'bg-[#43623D]' : 'bg-gray-300'}`}
                style={{ width: 40, height: 22 }}
              >
                <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${repeatWeekly ? 'translate-x-[18px]' : ''}`} style={{ width: 18, height: 18 }} />
              </button>
            </div>
          </label>
        </div>

        {/* Footer */}
        <div className="flex gap-2 px-5 py-3.5 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-xs font-semibold rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!fromTime || !toTime || saving}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              fromTime && toTime && !saving
                ? "bg-[#655CBC] text-white hover:opacity-90 shadow-sm"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {saving ? "Saving..." : repeatWeekly ? `Save for ${repeatWeeks} weeks` : "Save Slot"}
          </button>
        </div>
      </div>
    </div>
  );
}
