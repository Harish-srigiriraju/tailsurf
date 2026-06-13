import { Input } from "../../ui/ui/Input";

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

      <Input
        type={type}
        name={name}
        value={value}
        onChange={handleInput}
        className={className}
        pattern={pattern}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!error}
        {...props}
      />

      {error && (
        <p className="mt-1.5 text-sm text-red-500 font-medium">{error}</p>
      )}
    </div>
  );
};
