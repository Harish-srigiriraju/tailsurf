export const AuthToggle = ({ activeBtn, setActiveBtn }) => {
  const btnNames = ["Sign In", "Sign Up"];
  return (
    <div className="w-full flex border-b border-gray-200">
      {btnNames.map((btn, index) => (
        <button
          key={index}
          onClick={() => setActiveBtn(index)}
          className={`flex-1 pb-3 text-sm font-semibold text-center transition-all duration-200 relative ${
            activeBtn === index
              ? "text-[#655CBC]"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          {btn}
          {activeBtn === index && (
            <div className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-[#655CBC] rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
};
