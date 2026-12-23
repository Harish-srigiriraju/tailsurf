export const Input = ({ type = "text", value, className, onChange, name, placeholder, autoComplete = "off", ...props }) => {
    return (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${className} border border-gray-200 rounded-xl px-4 py-3 w-full text-gray-900 text-[15px] focus:outline-none focus:border-gray-900 focus:ring-0 transition placeholder:text-gray-400`}
        {...props}
      />
    );
  };
