import { Link } from "react-router-dom";
import { FiLock } from "react-icons/fi";

export const ProGate = ({ children, feature = "This feature" }) => {
  const plan = sessionStorage.getItem("plan");
  const isPro = plan === "pro_trial" || plan === "pro" || plan === "pro_beta_founding";

  if (isPro) return children;

  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-5">
        <FiLock className="text-2xl text-gray-500" />
      </div>
      <h2 className="text-lg font-bold text-gray-900 mb-2">
        {feature} is a Pro feature
      </h2>
      <p className="text-sm text-gray-600 max-w-sm mb-6">
        Upgrade to Tailsurf Pro to access online request calendar, invoicing, email notifications, and more.
      </p>
      <Link to="/register/trial">
        <button className="px-6 py-3 text-sm font-semibold text-white bg-[#655CBC] rounded-full hover:opacity-90 transition-all">
          Upgrade to Pro — $29/mo
        </button>
      </Link>
      <p className="text-xs text-gray-500 mt-3">30-day free trial included</p>
    </div>
  );
};

export default ProGate;
