import { GoDotFill } from "react-icons/go";

export function CalendarLegend({ items }) {
  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 mt-4">
      <h3 className="text-[12px] font-semibold text-gray-900 mb-2">Calendar Legend</h3>
      {items.map(({ color, label }) => (
        <div className="flex items-center gap-2 py-1" key={label}>
          <GoDotFill className="text-[10px]" style={{ color }} />
          <span className="text-[12px] text-gray-600">{label}</span>
        </div>
      ))}
    </div>
  );
}
