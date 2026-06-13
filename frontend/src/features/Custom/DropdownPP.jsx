export const DropdownPP = ({ label, name, value, onChange, error, options, className }) => {
    return (
      <div className={`  flex flex-col ${className}`}>
        <label htmlFor={name} className="mb-1 font-medium text-gray-700">{label}</label>
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="">Select {label}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
      </div>
    );
  };
  
  