import React from "react";

const DropdownMenu = ({ options, onSelect }) => {
  return (
    <ul
      className="absolute z-10 flex flex-col bg-white rounded-xl border-2 border-gray-200 w-full mt-1 shadow-sm"
      role="listbox"
    >
      {options.map((option, index) => (
        <li
          key={index}
          className="p-2.5 text-[13px] cursor-pointer text-gray-600 hover:bg-gray-100"
          onClick={() => onSelect(option)}
          role="option"
        >
          {option==='THIRTY_MIN'?'Per 30 min':option==='Hourly'?'Per hour':option==='Day'?'Per day':option==='Night'?'Per night':option}
        </li>
      ))}
    </ul>
  );
};

export default DropdownMenu;
