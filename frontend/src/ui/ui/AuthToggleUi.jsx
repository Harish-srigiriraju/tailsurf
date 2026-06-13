export const AuthToggle = ({ activeBtn, setActiveBtn }) => {
  const btnNames = ["Sign In", "Sign Up"];
  return (
    <div className="w-full flex bg-gray-100 rounded-full p-1">
      {btnNames.map((btn, index) => (
        <button
          key={index}
          onClick={() => setActiveBtn(index)}
          className={`flex-1 py-3 text-sm font-bold rounded-full text-center transition-all duration-200 ${
            activeBtn === index
              ? "bg-[#3B5AE6] text-white shadow-sm"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          {btn}
        </button>
      ))}
    </div>
  );
};
