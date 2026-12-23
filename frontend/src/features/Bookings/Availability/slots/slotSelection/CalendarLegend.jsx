import { GoDotFill } from "react-icons/go";

export function CalendarLegend({ items }) {
  return (
    <div className="flex items-center gap-5 mt-4 px-1">
      {items.map(({ color, label }) => (
        <div className="flex items-center gap-2" key={label}>
          <span className="w-2 h-2 rounded-full" style={{ background: color }} />
          <span className="text-[12px] text-gray-500">{label}</span>
        </div>
      ))}
    </div>
  );
}
