import { useState } from "react";
import { Input } from "../../ui/ui/Input";
import { FiEye, FiEyeOff } from "react-icons/fi";

export const InputPP = ({
  label,
  placeholder,
  name,
  value,
  className,
  onChange,
  onInputFormat,
  hideHyt=false,
  type = "text",
  required = false,
  pattern = null,
  error = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const handleInput = (e) => {
    let val = e.target.value;
    if (onInputFormat) {
      val = onInputFormat(val);
      e.target.value = val;
    }
    onChange(e);
  };

  return (
    <div className="w-full mb-5 relative">
      <div className="flex gap-1 items-start mb-1.5">
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
          {label}
        </label>
        {required && <span className="text-red-500 text-sm">*</span>}
      </div>

      <div className="relative">
        <Input
          type={isPassword && showPassword ? "text" : type}
          name={name}
          value={value}
          onChange={handleInput}
          className={`${className} ${isPassword ? "pr-11" : ""}`}
          pattern={pattern}
          placeholder={placeholder}
          required={required}
          aria-invalid={!!error}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition p-1"
            tabIndex={-1}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-red-500 font-medium">{error}</p>
      )}
    </div>
  );
};
