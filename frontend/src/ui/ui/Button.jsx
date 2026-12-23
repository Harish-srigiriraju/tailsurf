export const Button = ({ children, onClick, className = "", disabled = false, type = "button" }) => {
    return (
      <button
        onClick={onClick}
        type={type}
        disabled={disabled}
        className={`px-6 py-3 bg-[#655CBC] text-white rounded-full font-semibold hover:opacity-90 transition-all disabled:opacity-50 ${className}`}
      >
        {children}
      </button>
    );
  };
