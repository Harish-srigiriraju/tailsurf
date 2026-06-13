export const Input = ({ type = "text", value, className, onChange, name, placeholder, autoComplete = "off", ...props }) => {
    return (
      <input
        type={type}
        name={name}
        defaultValue={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${className} border-2 border-gray-200 rounded-xl px-4 py-3 w-full text-gray-900 text-[15px] focus:outline-none focus:border-[#3B5AE6] focus:ring-1 focus:ring-[#3B5AE6]/20 transition placeholder:text-gray-300`}
        {...props}
      />
    );
  };
